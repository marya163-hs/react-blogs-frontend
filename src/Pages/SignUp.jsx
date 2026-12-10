import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import useAuthStore from "../store/authStore";

export default function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const setUser = useAuthStore((state)=>state.setUser);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
  
    const response = await fetch(
      "http://localhost:5000/api/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );
  
    const result = await response.json();
  
    if (response.ok && result.success) {
      localStorage.setItem("token", result.token);
      setUser(result.user);
      navigate("/");
    } else {
      setMessage(result.message || "Signup failed");
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20">

      <h1 className="text-2xl font-bold mb-6">
        Create Account
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit">
          Sign Up
        </Button>

        <p>{message}</p>

        <Link to="/login">
          Already have an account? Login
        </Link>

      </form>

    </div>
  );
}