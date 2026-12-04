"use client";

import Link from "next/link";
import api from "@/lib/api.js";
import { useState } from "react";
import { useRouter } from 'next/navigation'

export default function Login() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const router = useRouter()

    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);
        setError(null);

        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const response = await api.post("token/", {
                email,
                password
            });

            router.push('/')
        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "Invalid email or password."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-[80vh] bg-[#F7F3ED] flex items-center justify-center px-4 py-16">

            <div className="w-full max-w-md">

                {/* Heading */}
                <div className="text-center mb-10">
                    <p className="text-[#8B684A] text-xs tracking-[0.3em] uppercase mb-4">
                        Welcome Back
                    </p>

                    <h1 className="text-4xl font-serif text-[#29231E] mb-3">
                        Sign In
                    </h1>

                    <p className="text-[#796D62] text-sm">
                        Welcome back. Your next favorite fragrance awaits.
                    </p>
                </div>

                {/* Login Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 sm:p-10 shadow-sm border border-[#EDE5DA]"
                >

                    {/* Email */}
                    <div className="mb-6">
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#29231E] mb-2"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                            disabled={loading}
                            className="w-full px-4 py-3 bg-[#F7F3ED] border border-[#EDE5DA] text-[#29231E] placeholder:text-[#A99B8D] text-sm outline-none focus:border-[#8B684A] transition disabled:opacity-60"
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-4">
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-[#29231E] mb-2"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            required
                            disabled={loading}
                            className="w-full px-4 py-3 bg-[#F7F3ED] border border-[#EDE5DA] text-[#29231E] placeholder:text-[#A99B8D] text-sm outline-none focus:border-[#8B684A] transition disabled:opacity-60"
                        />
                    </div>

                    {/* Forgot Password */}
                    <div className="flex justify-end mb-8">
                        <Link
                            href="/forgot-password"
                            className="text-xs text-[#8B684A] hover:text-[#29231E] transition"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="text-red-600 text-sm mb-4 text-center">
                            {error}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#29231E] text-white py-3.5 text-sm uppercase tracking-[0.2em] hover:bg-[#8B684A] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>

                    {/* Register */}
                    <p className="text-center text-sm text-[#796D62] mt-8">
                        Don't have an account?{" "}
                        <Link
                            href="/register"
                            className="text-[#8B684A] font-medium hover:text-[#29231E] transition"
                        >
                            Create Account
                        </Link>
                    </p>

                </form>

                {/* Bottom Text */}
                <p className="text-center text-[10px] text-[#A99B8D] tracking-[0.2em] uppercase mt-8">
                    Discover Your Signature Scent
                </p>

            </div>
        </main>
    );
}
