import React from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { NoteProvider } from "./context/NotesContext.jsx";

import AppRouter from "./routes/AppRouter.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <AuthProvider>
      <NoteProvider>
        <BrowserRouter>
          <Navbar />
          <AppRouter />
        </BrowserRouter>
      </NoteProvider>
    </AuthProvider>
  );
}

export default App;
