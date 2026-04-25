from flask import Flask, request, jsonify
from flask_cors import CORS
import jwt
import datetime
import os
import bcrypt
from dotenv import load_dotenv
from functools import wraps
from db import conn, cursor

load_dotenv()

app = Flask(__name__)
CORS(app)
app.config['SECRET_KEY'] = os.getenv('JWT_SECRET')

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        try:
            token = token.split(" ")[1]  # Bearer <token>
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            request.user_id = data['user_id']
            request.role = data['role']
        except:
            return jsonify({'message': 'Token is invalid!'}), 401
        return f(*args, **kwargs)
    return decorated

def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token_required(f)  # First check token
        if request.role != 'admin':
            return jsonify({'message': 'Admin access required!'}), 403
        return f(*args, **kwargs)
    return decorated

# -------------------------------
# Student Register
# -------------------------------
@app.route("/register", methods=["POST"])
def register():
    data = request.json

    name = data["name"]
    email = data["email"]
    password = bcrypt.hashpw(data["password"].encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    sql = "INSERT INTO students(name,email,password) VALUES(%s,%s,%s)"
    values = (name, email, password)

    cursor.execute(sql, values)
    conn.commit()

    return jsonify({"message": "Registered Successfully"})


# -------------------------------
# Common Login for Students and Admins
# -------------------------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json

    email = data["email"]
    password = data["password"]

    # Check students table
    sql_student = "SELECT id, name, email, password FROM students WHERE email=%s"
    cursor.execute(sql_student, (email,))
    student = cursor.fetchone()

    if student:
        # Check password (support both hashed and plain for migration)
        if bcrypt.checkpw(password.encode('utf-8'), student['password'].encode('utf-8')) or student['password'] == password:
            token = jwt.encode({
                'user_id': student['id'],
                'role': 'student',
                'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
            }, app.config['SECRET_KEY'], algorithm='HS256')
            del student['password']  # Don't send password back
            return jsonify({
                "success": True,
                "token": token,
                "user": student,
                "role": "student"
            })

    # Check admins table
    sql_admin = "SELECT id, name, email, password FROM admins WHERE email=%s"
    cursor.execute(sql_admin, (email,))
    admin = cursor.fetchone()

    if admin:
        # Check password
        if bcrypt.checkpw(password.encode('utf-8'), admin['password'].encode('utf-8')) or admin['password'] == password:
            token = jwt.encode({
                'user_id': admin['id'],
                'role': 'admin',
                'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
            }, app.config['SECRET_KEY'], algorithm='HS256')
            del admin['password']
            return jsonify({
                "success": True,
                "token": token,
                "user": admin,
                "role": "admin"
            })

    return jsonify({
        "success": False,
        "message": "Invalid Credentials"
    })


# -------------------------------
# Get Subjects
# -------------------------------
@app.route("/subjects", methods=["GET"])
def get_subjects():
    cursor.execute("SELECT * FROM subjects")
    data = cursor.fetchall()

    return jsonify(data)


# -------------------------------
# Select Subject
# -------------------------------
@app.route("/select-subject", methods=["POST"])
def select_subject():
    data = request.json

    student_id = data["student_id"]
    subject_id = data["subject_id"]

    sql = """
    INSERT INTO student_subjects(student_id, subject_id)
    VALUES(%s,%s)
    """

    cursor.execute(sql, (student_id, subject_id))
    conn.commit()

    return jsonify({"message": "Subject Selected"})


# -------------------------------
# Get Questions by Subject
# -------------------------------
@app.route("/questions/<int:id>", methods=["GET"])
def get_questions(id):
    sql = "SELECT * FROM questions WHERE subject_id=%s"
    cursor.execute(sql, (id,))
    data = cursor.fetchall()

    return jsonify(data)


# -------------------------------
# Submit Result
# -------------------------------
@app.route("/submit-result", methods=["POST"])
def submit_result():
    data = request.json

    student_id = data["student_id"]
    subject_id = data["subject_id"]
    score = data["score"]
    total = data["total"]

    sql = """
    INSERT INTO results(student_id,subject_id,score,total)
    VALUES(%s,%s,%s,%s)
    """

    cursor.execute(sql, (student_id, subject_id, score, total))
    conn.commit()

    return jsonify({"message": "Result Saved"})

# Add this code ABOVE Run section in your app.py

# -------------------------------
# Leaderboard
# -------------------------------
@app.route("/leaderboard", methods=["GET"])
def leaderboard():

    cursor.execute("""
        SELECT students.name,
        SUM(results.score) AS total_score
        FROM results
        JOIN students
        ON students.id = results.student_id
        GROUP BY results.student_id
        ORDER BY total_score DESC
    """)

    data = cursor.fetchall()

    return jsonify(data)
# -------------------------------
# Profile
# -------------------------------
@app.route("/profile/<int:id>", methods=["GET"])
def profile(id):

    # student info
    cursor.execute(
        "SELECT id,name,email FROM students WHERE id=%s",
        (id,)
    )
    student = cursor.fetchone()

    # selected subjects
    cursor.execute("""
        SELECT subjects.subject_name
        FROM student_subjects
        JOIN subjects
        ON student_subjects.subject_id = subjects.id
        WHERE student_subjects.student_id=%s
    """, (id,))
    subjects = cursor.fetchall()

    # results
    cursor.execute("""
        SELECT subjects.subject_name, results.score, results.total
        FROM results
        JOIN subjects
        ON results.subject_id = subjects.id
        WHERE results.student_id=%s
    """, (id,))
    results = cursor.fetchall()

    return jsonify({
        "student": student,
        "subjects": subjects,
        "results": results
    })



# Add Subject (Admin Only)
# -------------------------------
@app.route("/add-subject", methods=["POST"])
@admin_required
def add_subject():
    data = request.json

    name = data["subject_name"]

    cursor.execute(
        "INSERT INTO subjects(subject_name) VALUES(%s)",
        (name,)
    )
    conn.commit()

    return jsonify({"message": "Subject Added"})


# -------------------------------
# Add Question (Admin Only)
# -------------------------------
@app.route("/add-question", methods=["POST"])
@admin_required
def add_question():
    data = request.json

    sql = """
    INSERT INTO questions(
      subject_id, question,
      op1, op2, op3, op4, answer
    )
    VALUES(%s,%s,%s,%s,%s,%s,%s)
    """

    values = (
        data["subject_id"],
        data["question"],
        data["op1"],
        data["op2"],
        data["op3"],
        data["op4"],
        data["answer"]
    )

    cursor.execute(sql, values)
    conn.commit()

    return jsonify({"message": "Question Added"})

# -------------------------------
# Delete Subject (Admin Only)
# -------------------------------
@app.route("/delete-subject/<int:id>", methods=["DELETE"])
@admin_required
def delete_subject(id):

    cursor.execute(
        "DELETE FROM subjects WHERE id=%s",
        (id,)
    )

    conn.commit()

    return jsonify({
        "message": "Subject Deleted"
    })


# -------------------------------
# Get All Questions (Admin Only)
# -------------------------------
@app.route("/all-questions", methods=["GET"])
@admin_required
def all_questions():

    cursor.execute("""
        SELECT questions.id,
        questions.question,
        subjects.subject_name
        FROM questions
        JOIN subjects
        ON questions.subject_id = subjects.id
    """)

    data = cursor.fetchall()

    return jsonify(data)


# -------------------------------
# Delete Question (Admin Only)
# -------------------------------
@app.route("/delete-question/<int:id>", methods=["DELETE"])
@admin_required
def delete_question(id):

    cursor.execute(
        "DELETE FROM questions WHERE id=%s",
        (id,)
    )

    conn.commit()

    return jsonify({
        "message": "Question Deleted"
    })

# -------------------------------
# Run
# -------------------------------
if __name__ == "__main__":
    app.run(debug=True)