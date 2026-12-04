"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#29231E] text-[#D8CFC3]">

            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div>
                        <Link href="/">
                            <h2 className="text-2xl font-serif tracking-[3px] text-[#F7F3ED] mb-2">
                                ESSENCE
                            </h2>

                            <p className="text-[9px] tracking-[5px] text-[#A17B58] mb-6">
                                PERFUMES
                            </p>
                        </Link>

                        <p className="text-sm text-[#B8AA9A] leading-7 max-w-xs">
                            Discover the art of fragrance.
                            Find your signature scent and make
                            every moment unforgettable.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm uppercase tracking-[3px] text-[#F7F3ED] mb-6">
                            Explore
                        </h3>

                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link href="/" className="hover:text-[#A17B58] transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="hover:text-[#A17B58] transition">
                                    Fragrances
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-[#A17B58] transition">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-sm uppercase tracking-[3px] text-[#F7F3ED] mb-6">
                            Customer Care
                        </h3>

                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link href="/contact" className="hover:text-[#A17B58] transition">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/shipping" className="hover:text-[#A17B58] transition">
                                    Shipping Information
                                </Link>
                            </li>
                            <li>
                                <Link href="/returns" className="hover:text-[#A17B58] transition">
                                    Returns & Exchanges
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm uppercase tracking-[3px] text-[#F7F3ED] mb-6">
                            Get In Touch
                        </h3>

                        <p className="text-sm text-[#B8AA9A] leading-7">
                            Have a question about a fragrance?
                            We'd love to hear from you.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-block mt-5 border border-[#A17B58] text-[#D8CFC3] px-6 py-3 text-xs uppercase tracking-[2px] hover:bg-[#A17B58] hover:text-white transition"
                        >
                            Contact Us
                        </Link>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-[#51443A] mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-xs text-[#968777]">
                        © 2026 ESSENCE PERFUMES. All rights reserved.
                    </p>

                    <p className="text-xs text-[#968777] tracking-wide">
                        Find Your Signature Scent.
                    </p>

                </div>

            </div>
        </footer>
    );
}
