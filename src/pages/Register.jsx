import { useState } from "react";
import { registerUser } from "../services/api";

export default function Register({ setPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    console.log("REGISTER CLICKED");

  const res = await registerUser({ name, email, password });

  if (res.success) {
    alert("Registered successfully");
    setPage("login");
  } else {
    alert(res.message || "Registration failed");
  }
};


  return (
    <div className="h-screen flex items-center justify-center bg-blue-500">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4">Register</h2>

        <input className="border p-2 w-full mb-2" placeholder="Name"
          onChange={(e) => setName(e.target.value)} />

        <input className="border p-2 w-full mb-2" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} />

        <input type="password" className="border p-2 w-full mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button
        type="button"
          className="bg-green-500 text-white w-full py-2"
          onClick={handleRegister}
        >
          Register
        </button>
      </div>
    </div>
  );
}
