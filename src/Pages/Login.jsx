import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import useAuthStore from "../store/authStore";

function Login () {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const setUser= useAuthStore((state)=>state.setUser);

  async function handleLogin(e) {
    e.preventDefault();

    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      }
    );

    const result = await response.json();
    console.log(result);

    if (result.success) {
      setMessage("Login successful");
      localStorage.setItem("token", result.token);
      setUser(result.user);
      navigate("/")
    } else {
      setMessage(result.message);
    }
  }




  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <form onSubmit={handleLogin}
            className="bg-white p-8 rounded-xl shadow-md w-96 flex flex-col gap-4">

        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <input 
          type="email"
          placeholder="type ypur email"
          value={email}
          onChange={e => setEmail(e.target.value) }
          className="w-full border p-3 rounded pb-4"
          required

        />

        <input 
          type="password"
          placeholder="enter your password"
          value={password}
          onChange={e=> setPassword(e.target.value)}
          className="w-full border p-3 rounded pb-4"
          required
        />

        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded mt-8">
          Login
        </button>
        <Link to="/signup">
          Don't have an account? Sign Up
        </Link>

        <p className="text-center mt-4">
          {message}
        </p>


        

      </form>
  

    </div>

  )
}

export default Login



