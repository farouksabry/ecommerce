"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api.js";

export default function Register() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        password2: "",
        dob: "",
        gender: "",
        country: "",
        mobile: "",
    });

    useEffect(() => {
        async function getCountries() {
            try {
                const response = await api.get("accounts/countries/");
                setCountries(response.data);
            } catch (error) {
                setError(
                    error.response?.data
                        ? JSON.stringify(error.response.data)
                        : "Unable to load countries. Please try again."
                );
            }
        }

        getCountries();
    }, []);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleRegistration(e) {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post("register/", formData);
            console.log(response.data);
        } catch (error) {
            const data = error.response?.data;

            setError(
                data
                    ? JSON.stringify(data)
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    const inputStyle =
        "w-full rounded-md border border-[#E5DED4] bg-white px-4 py-3 text-sm text-[#292720] outline-none transition placeholder:text-[#A49A8C] focus:border-[#A66B4F] focus:ring-1 focus:ring-[#A66B4F]";

    const labelStyle =
        "mb-2 block text-xs font-semibold uppercase tracking-wider text-[#514A40]";

    return (
        <main className="min-h-screen bg-[#F8F5F0]">

            <div className="grid min-h-screen lg:grid-cols-2">

                {/* Left - Image Section */}
                {/* <section className="relative hidden overflow-hidden lg:block">

                    <img
                        src="/images/perfume-register.jpg"
                        alt="Luxury perfume collection"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#17140F]/80 via-[#17140F]/20 to-transparent" />

                    <div className="absolute bottom-16 left-12 right-12 text-white">
                        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#D8B99B]">
                            Discover Your Signature
                        </p>

                        <h2 className="max-w-lg text-5xl font-light leading-tight">
                            A fragrance is the art of leaving an impression.
                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                            Explore a world of exceptional fragrances,
                            timeless elegance, and unforgettable scents.
                        </p>
                    </div>
                </section> */}
                {/* Left - Image Section */}
                <section className="relative hidden min-h-screen overflow-hidden lg:block">

                    <img
                        src="/images/perfume-register.png"
                        alt="Luxury perfume collection"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#17140F]/80 via-[#17140F]/20 to-transparent" />

                    <div className="absolute bottom-16 left-12 right-12 z-10 text-white">
                        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#D8B99B]">
                            Discover Your Signature
                        </p>

                        <h2 className="max-w-lg text-5xl font-light leading-tight">
                            A fragrance is the art of leaving an impression.
                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                            Explore a world of exceptional fragrances,
                            timeless elegance, and unforgettable scents.
                        </p>
                    </div>
                </section>
                {/* Right - Registration Form */}
                <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-14">

                    <div className="w-full max-w-xl">

                        {/* Logo */}
                        <div className="mb-10 text-center">
                            <Link
                                href="/"
                                className="text-3xl font-semibold tracking-[0.25em] text-[#292720]"
                            >
                                ESSENCE
                            </Link>

                            <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-[#A66B4F]">
                                The Art of Fragrance
                            </p>
                        </div>

                        {/* Heading */}
                        <div className="mb-8">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A66B4F]">
                                Welcome to our world
                            </p>

                            <h1 className="text-3xl font-light tracking-wide text-[#292720] sm:text-4xl">
                                Create Your Account
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-[#847B70]">
                                Join our fragrance community and discover
                                scents worth remembering.
                            </p>
                        </div>

                        <form onSubmit={handleRegistration} className="space-y-5">

                            {/* Name */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelStyle}>
                                        First Name
                                    </label>

                                    <input
                                        className={inputStyle}
                                        name="first_name"
                                        placeholder="First name"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>
                                        Last Name
                                    </label>

                                    <input
                                        className={inputStyle}
                                        name="last_name"
                                        placeholder="Last name"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className={labelStyle}>
                                    Email Address
                                </label>

                                <input
                                    className={inputStyle}
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelStyle}>
                                        Password
                                    </label>

                                    <input
                                        className={inputStyle}
                                        type="password"
                                        name="password"
                                        placeholder="Enter password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>
                                        Confirm Password
                                    </label>

                                    <input
                                        className={inputStyle}
                                        type="password"
                                        name="password2"
                                        placeholder="Confirm password"
                                        value={formData.password2}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Gender and DOB */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelStyle}>
                                        Gender
                                    </label>

                                    <select
                                        className={inputStyle}
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select gender</option>
                                        <option value="M">Male</option>
                                        <option value="F">Female</option>
                                        <option value="P">Prefer not to say</option>
                                    </select>
                                </div>

                                <div>
                                    <label className={labelStyle}>
                                        Date of Birth
                                    </label>

                                    <input
                                        className={inputStyle}
                                        type="date"
                                        name="dob"
                                        value={formData.dob}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Mobile */}
                            <div>
                                <label className={labelStyle}>
                                    Mobile Number
                                </label>

                                <input
                                    className={inputStyle}
                                    type="tel"
                                    name="mobile"
                                    placeholder="Enter your mobile number"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Country */}
                            <div>
                                <label className={labelStyle}>
                                    Country
                                </label>

                                <select
                                    className={inputStyle}
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select your country
                                    </option>

                                    {countries.map((country) => (
                                        <option
                                            key={country.code}
                                            value={country.code}
                                        >
                                            {country.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#292720] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-[#A66B4F] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                            </button>

                        </form>

                        {/* Login */}
                        <div className="mt-8 border-t border-[#E5DED4] pt-6 text-center">
                            <p className="text-sm text-[#847B70]">
                                Already have an account?{" "}

                                <Link
                                    href="/login"
                                    className="font-semibold text-[#A66B4F] transition hover:text-[#292720]"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>

                        {/* Footer */}
                        <p className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] text-[#B0A698]">
                            The Art of Fragrance
                        </p>

                    </div>
                </section>
            </div>
        </main>
    );
}
