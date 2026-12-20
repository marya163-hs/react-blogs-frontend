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
    <div className="flex min-h-screen bg-slate-50 px-4 py-10 items-center justify-center">

      <form noValidate onSubmit={handleSubmit(handleLogin)}
            className="bg-white p-8 sm:p-9 rounded-xl shadow-md shadow-slate-200/50 w-96 flex flex-col gap-4 border border-slate-200">

        <h1 className="text-3xl font-bold text-center mb-5 text-slate-900">Login</h1>

        <input 
          type="email"
          placeholder="type ypur email"
          {...register("email")}
          className="w-full border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none transition rounded-xl pb-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
          className="w-full border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none transition rounded-xl pb-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          required
        />

        {errors.password && (
          <p className="text-red-600 text-sm">
            {errors.password.message}
          </p>
        )}


        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold transition hover:bg-blue-700 mt-4">
          Login
        </button>
        <Link to="/signup" className="text-center text-sm font-medium text-blue-600 transition hover:text-blue-900">
          Don't have an account? Sign Up
        </Link>

        <p className="text-center mt-2 text-sm text-slate-600">
          {message}
        </p>


        

      </form>
  

    </div>

  )
}

export default Login



