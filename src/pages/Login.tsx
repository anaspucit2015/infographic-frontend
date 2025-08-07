import { NavBar } from "@/components/NavBar";
import { NavLink, useNavigate  } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { BASE_URL } from "@/constants/env";
import { Footer } from "react-day-picker";
import FooterPage from "@/components/Footer";
import { useToast, toast} from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useAuth } from "@/hooks/useAuth";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, tempStaticLogin } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      // 04/08 - Temporary static login for backend issues
      const result = tempStaticLogin(data.email, data.password);
      
      if (result.success) {
        // 04/08 - Redirect to dashboard on success
        navigate("/dashboard");
        toast({
          title: "Success!",
          description: "You're logged in successfully.",
        });
      } else {
        // 04/08 - Show error message
        toast({
          title: "Error!",
          description: result.message,
          variant: "error",
        });
      }

      // 04/08 - Original API call (commented for backend issues)
      // const response = await axios.post(`${BASE_URL}auth/login`, data); Old api intigrated 
      // const response = await axios.post(`${BASE_URL}/api/v1/auth/login`, data); New api intigrated 

      // const { token, user } = response.data;
      // login(user, token);
      // navigate("/dashboard");
      // toast({
      //   title: "Success!",
      //   description: "You're logged in successfully.",
      // });
    } catch (error: any) {
      console.error("Login error:", error.response?.data || error.message);
      toast({
        title: "Error!",
        description: error.error ?? "Login failed. Please check your credentials.",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <section className="bg-white w-full max-w-lg rounded-2xl shadow p-8 my-12">
          <h1 className="text-3xl text-center font-extrabold mb-4 text-blue-900">
            Login
          </h1>
          <p className="mb-5 text-md text-neutral-700">
            Please sign in to access your dashboard and manage your account.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="w-full border px-4 py-2 rounded-lg"
              />
              {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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
              {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-800 text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition"
            >
              {loading ? "Please wait..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-xs text-gray-500">
            Don’t have an account?{" "}
            <NavLink to="/signup" className="text-blue-700 underline">
              Register
            </NavLink>
          </div>
        </section>
      </main>
      <FooterPage />
    </div>
  );
}
