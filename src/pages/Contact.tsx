"use client";

import FooterPage from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { BASE_URL } from "@/constants/env";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      const res = await axios.post(`${BASE_URL}contact`, data);
      toast({
        title: "Success!",
        description: "Message sent successfully!",
      });
      reset();
    } catch (error) {
      console.error(error);
      toast({
        title: "Error!",
        description: "Failed to send message. Please try again later.",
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
          <h1 className="text-3xl font-extrabold mb-4 text-blue-900">
            Contact Us
          </h1>
          <p className="mb-5 text-lg text-neutral-700">
            Have a question, suggestion, or want to get in touch? Fill out the
            form below.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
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
                placeholder="Your Email"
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
              <textarea
                placeholder="Your Message"
                {...register("message")}
                className="w-full border px-4 py-2 rounded-lg min-h-[100px]"
              />
              {errors.message && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-800 text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          <div className="mt-4 text-xs text-gray-500">
            Or email us:{" "}
            <a
              href="mailto:duakhan80@outlook.com"
              className="text-blue-700 underline"
            >
              duakhan80@outlook.com
            </a>
          </div>
        </section>
      </main>
      <FooterPage />
    </div>
  );
}
