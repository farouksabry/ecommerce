
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="bg-[#F7F3ED] border-b border-[#DED4C8] sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="h-20 flex items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="flex flex-col">
                        <span className="text-2xl font-serif tracking-[3px] text-[#29231E]">
                            ESSENCE
                        </span>
                        <span className="text-[9px] tracking-[5px] text-[#A17B58] text-center">
                            PERFUMES
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-10">
                        <Link href="/" className="text-sm text-[#796D62] hover:text-[#A17B58] transition">
                            Home
                        </Link>

                        <Link href="/products" className="text-sm text-[#796D62] hover:text-[#A17B58] transition">
                            Fragrances
                        </Link>

                        <Link href="/about" className="text-sm text-[#796D62] hover:text-[#A17B58] transition">
                            About Us
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-5">

                        {/* Login & Register */}
                        <div className="hidden md:flex items-center gap-5">
                            <Link
                                href="/login"
                                className="text-sm text-[#796D62] hover:text-[#A17B58] transition"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="px-5 py-2.5 bg-[#292720] text-[#F7F3ED] text-sm hover:bg-[#A66B4F] transition"
                            >
                                Register
                            </Link>
                        </div>

                        {/* Cart */}
                        <Link
                            href="/cart"
                            className="text-[#29231E] hover:text-[#A17B58] transition"
                            aria-label="Shopping cart"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H5" />
                                <circle cx="10" cy="21" r="1" />
                                <circle cx="19" cy="21" r="1" />
                            </svg>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden text-[#29231E]"
                            aria-label="Toggle navigation"
                            aria-expanded={menuOpen}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="25"
                                height="25"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                            >
                                {menuOpen ? (
                                    <>
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </>
                                ) : (
                                    <>
                                        <path d="M4 7h16" />
                                        <path d="M4 12h16" />
                                        <path d="M4 17h16" />
                                    </>
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <nav className="md:hidden flex flex-col gap-5 pb-6 pt-3 border-t border-[#DED4C8]">
                        <Link href="/" onClick={closeMenu}
                            className="text-sm text-[#796D62] hover:text-[#A17B58]">
                            Home
                        </Link>

                        <Link href="/products" onClick={closeMenu}
                            className="text-sm text-[#796D62] hover:text-[#A17B58]">
                            Fragrances
                        </Link>

                        <Link href="/about" onClick={closeMenu}
                            className="text-sm text-[#796D62] hover:text-[#A17B58]">
                            About Us
                        </Link>

                        <div className="border-t border-[#DED4C8] pt-4 flex flex-col gap-4">
                            <Link href="/login" onClick={closeMenu}
                                className="text-sm text-[#796D62] hover:text-[#A17B58]">
                                Login
                            </Link>

                            <Link href="/register" onClick={closeMenu}
                                className="text-sm text-[#A17B58] font-medium">
                                Create an Account
                            </Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}
