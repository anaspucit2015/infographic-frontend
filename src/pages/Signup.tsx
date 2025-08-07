"use client";

import { NavBar } from "@/components/NavBar";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { BASE_URL } from "@/constants/env";
import { useToast } from "@/hooks/use-toast";

const signupSchema = z.object({
  name: z.string().min(4, { message: "Name must be at least 4 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z
    .string()
    .min(10, { message: "Phone must be at least 10 digits" })
    .regex(/^\d+$/, { message: "Phone must contain only numbers" }),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => ({ message: "Gender is required" }),
  }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });


  const onSubmit = (data: SignupFormData) => {
    setLoading(true);
    console.log("Form Data", data);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${BASE_URL}/api/v1/auth/register`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        toast({
          title: "Success!",
          description: "Your action was completed successfully.",
          variant: "destructive", // For an error/destructive style
        });
        setLoading(false);
      })
      .catch((error) => {
        toast({
          title: "Error!",
          description: error.response?.data?.message || "An error occurred.",
          variant: "error", // Use the default style
        });
        setLoading(false);
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <section className="bg-white w-full max-w-lg rounded-2xl shadow p-8 mt-12">
          <h1 className="text-3xl text-center font-extrabold mb-4 text-blue-900">
            Sign Up
          </h1>
          <p className="mb-5 text-md text-neutral-700">
            Create your account to access the dashboard and tools.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input
                type="text"
                placeholder="Full Name"
                {...register("name")}
                className="w-full border px-4 py-2 rounded-lg"
              />
              {errors.name && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                {...register("email")}
                className="w-full border px-4 py-2 rounded-lg"
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="text"
                placeholder="Phone Number"
                {...register("phone")}
                className="w-full border px-4 py-2 rounded-lg"
              />
              {errors.phone && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <select
                {...register("gender")}
                className="w-full border px-4 py-2 rounded-lg bg-white"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.gender.message}
                </p>
              )}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...register("password")}
                className="w-full border px-4 py-2 rounded-lg pr-10"
              />
              <button
                type="button"
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.password && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-800 text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition"
            >
              {loading ? "Please wait..." : "Register"}
            </button>
          </form>

          <div className="mt-4 text-xs text-gray-500">
            Already have an account?{" "}
            <NavLink to="/login" className="text-blue-700 underline">
              Login
            </NavLink>
          </div>
        </section>
      </main>
      <footer className="w-full py-5 text-center text-xs text-gray-400 mt-auto">
        © {new Date().getFullYear()} Li Pro. Crafted for LinkedIn creators.
      </footer>
    </div>
  );
}
