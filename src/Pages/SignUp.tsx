import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import useAuthStore from "../store/authStore";

import { useForm } from "react-hook-form";
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6,"Minimum 6 Characters"),

  confirmPassword: z.string()
}).refine((data)=> data.password === data.confirmPassword,{
  message: "passwords do not match",
  path: ["confirmPassword"]
});

type SignUpData = z.infer<typeof signupSchema>;

export default function Signup() {

  const {
    register,
    handleSubmit,
    formState:{errors}
  }= useForm<SignUpData>({
    resolver:zodResolver(signupSchema)
  });

  const [message, setMessage] = useState("");

  const setUser = useAuthStore((state)=>state.setUser);

  const navigate = useNavigate();

  async function handleSignUp(data: SignUpData) {
    
    const response = await fetch(
      "http://localhost:5000/api/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password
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
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 mx-auto ">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
          <h1 className="text-2xl font-bold mb-6">
            Create Account
          </h1>

          <form noValidate onSubmit={handleSubmit(handleSignUp)} className="flex flex-col gap-4">

            <Input
              type="email"
              placeholder="Email"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">
                {errors.email.message}
              </p>
            )}

            <Input
              type="password"
              placeholder="Password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">
                {errors.password.message}
              </p>
            )}

            <Input
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword")}

            />

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}

            <Button type="submit">
              Sign Up
            </Button>

            <p>{message}</p>

            <Link to="/login">
              Already have an account? Login
            </Link>

          </form>
      </div>

    </div>
  );
}