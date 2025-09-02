import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import NotesPage from "../pages/NotesPage";
import NotesFormPage from "../pages/NotesFormPage";
import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/notes" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/notes/new" element={<NotesFormPage />} />
        <Route path="/notes/:id" element={<NotesFormPage />} />
      </Route>
      
    </Routes>
  );
};

export default AppRouter;
