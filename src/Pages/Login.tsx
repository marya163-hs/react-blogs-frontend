import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
  email: z.string().email("invalid email address!"),

  password: z.string().min(6, "password must be at least 6 characters")
})

type LoginData = z.infer<typeof loginSchema>;

function Login () {

  const {
    register,
    handleSubmit,
    formState:{errors}
  }=useForm<LoginData>({
    resolver: zodResolver(loginSchema)
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const setUser= useAuthStore((state)=>state.setUser);

  async function handleLogin(data: LoginData) {

    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data),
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

      <form noValidate onSubmit={handleSubmit(handleLogin)}
            className="bg-white p-8 rounded-xl shadow-md w-96 flex flex-col gap-4">

        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <input 
          type="email"
          placeholder="type ypur email"
          {...register("email")}
          className="w-full border p-3 rounded pb-4"
          required

        />

        {errors.email && (
          <p className="text-red-500 text-sm">
            {errors.email.message}
          </p>
        )}

        <input 
          type="password"
          placeholder="enter your password"
          {...register("password")}
          className="w-full border p-3 rounded pb-4"
          required
        />

        {errors.password && (
          <p className="text-red-600 text-sm">
            {errors.password.message}
          </p>
        )}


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



