import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Result from "./pages/Result";
import Leaderboard from "./pages/Leaderboard";
import AddSubject from "./pages/AddSubject";
import EditSubject from "./pages/EditSubject";
import StartTest from "./pages/StartTest";
import Profile from "./pages/Profile";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageSubjects from "./pages/ManageSubjects";
import ManageQuestions from "./pages/ManageQuestions";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Student Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/add-subject" element={<AddSubject />} />
        <Route path="/edit-subject/:id" element={<EditSubject />} />
        <Route path="/start-test" element={<StartTest />} />
        <Route path="/result" element={<Result />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<Leaderboard />} />

        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
        <Route
          path="/manage-subjects"
          element={<ManageSubjects />}
        />
        <Route
          path="/manage-questions"
          element={<ManageQuestions />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;