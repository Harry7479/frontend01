import { useState } from "react";
import { loginUser } from "../services/api.js";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const data = await loginUser({ email, password });

    if (data.token) {
      localStorage.setItem("token", data.token);
      setPage("dashboard");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-amber-900">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
        type="button"
          className="bg-blue-500 text-white w-full py-2"
          onClick={handleLogin}
        >
          Login
        </button>

        <p
          className="text-sm mt-2 text-blue-500 cursor-pointer"
          onClick={() => setPage("register")}
        >
          Create account
        </p>
      </div>
    </div>
  );
}
