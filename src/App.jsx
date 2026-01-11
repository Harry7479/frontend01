import { useState } from "react";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {


  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  if (page === "login") return <Login setPage={setPage} />;
  if (page === "register") return <Register setPage={setPage} />;
  return <Dashboard setPage={setPage} />;
}
