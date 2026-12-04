"use client";

import Link from "next/link";

const categories = [
    {
        name: "For Him",
        description: "Bold scents. Timeless character.",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&q=85",
    },
    {
        name: "For Her",
        description: "Elegant scents. Lasting impressions.",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700&q=85",
    },
    {
        name: "Unisex",
        description: "Unique fragrances for everyone.",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=85",
    },
];

export default function Landing() {
    return (
        <main className="bg-[#F7F3ED] text-[#29231E]">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#EDE5DA]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[650px]">

                    {/* Hero Text */}
                    <div className="flex flex-col justify-center px-8 md:px-16 py-20 order-2 md:order-1">

                        <p className="uppercase tracking-[5px] text-xs text-[#A17B58] mb-8">
                            Discover Your Signature Scent
                        </p>

                        <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-8">
                            More Than
                            <br />
                            A Fragrance.
                            <br />
                            <span className="italic text-[#A17B58]">
                                An Identity.
                            </span>
                        </h1>

                        <p className="text-[#796D62] leading-8 max-w-md mb-10">
                            Explore a world of exceptional fragrances.
                            Find the scent that expresses your personality
                            and leaves a lasting impression.
                        </p>

                        <div>
                            <Link
                                href="/products"
                                className="inline-block bg-[#29231E] hover:bg-[#8B684A] text-white px-10 py-4 text-xs uppercase tracking-[3px] transition duration-300"
                            >
                                Explore Collection
                            </Link>
                        </div>

                        <div className="flex gap-12 mt-16">
                            <div>
                                <p className="font-serif text-2xl text-[#8B684A]">
                                    Luxury
                                </p>
                                <p className="text-xs text-[#968777] mt-2">
                                    In Every Drop
                                </p>
                            </div>

                            <div>
                                <p className="font-serif text-2xl text-[#8B684A]">
                                    Elegance
                                </p>
                                <p className="text-xs text-[#968777] mt-2">
                                    In Every Scent
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Hero Image */}
                    <div className="relative min-h-[400px] md:min-h-full order-1 md:order-2">
                        <img
                            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200&q=90"
                            alt="Luxury perfume bottle"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/5" />

                        <div className="absolute bottom-8 right-8 bg-[#F7F3ED]/90 p-6 max-w-[220px]">
                            <p className="text-xs uppercase tracking-[3px] text-[#A17B58] mb-2">
                                Essence Collection
                            </p>
                            <p className="font-serif text-xl">
                                Find Your Signature
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* BRAND INTRODUCTION */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto text-center">

                    <p className="uppercase tracking-[5px] text-xs text-[#A17B58] mb-7">
                        The Essence of Elegance
                    </p>

                    <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">
                        Every Fragrance Tells
                        <span className="italic text-[#A17B58]"> A Story.</span>
                    </h2>

                    <p className="text-[#796D62] leading-8">
                        We believe fragrance is more than just a scent.
                        It's a memory, a feeling, and an expression of who
                        you are. Discover fragrances that make every moment
                        unforgettable.
                    </p>

                    <div className="w-16 h-px bg-[#A17B58] mx-auto mt-10" />

                </div>
            </section>

            {/* CATEGORIES */}
            <section className="py-20 bg-[#EDE5DA] px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-14">
                        <p className="uppercase tracking-[5px] text-xs text-[#A17B58] mb-4">
                            Explore Our World
                        </p>

                        <h2 className="font-serif text-4xl md:text-5xl">
                            Find Your Fragrance
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {categories.map((category) => (
                            <Link
                                href="/products"
                                key={category.name}
                                className="group"
                            >
                                <div className="relative h-[420px] overflow-hidden bg-[#D8CFC3]">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                    />

                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />

                                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                        <h3 className="font-serif text-3xl mb-2">
                                            {category.name}
                                        </h3>

                                        <p className="text-sm text-white/80">
                                            {category.description}
                                        </p>

                                        <p className="text-xs uppercase tracking-[3px] mt-6">
                                            Discover More →
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}

                    </div>
                </div>
            </section>

            {/* FEATURED COLLECTION */}
            <section className="py-24 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-14">

                        <div>
                            <p className="uppercase tracking-[5px] text-xs text-[#A17B58] mb-4">
                                Carefully Selected
                            </p>

                            <h2 className="font-serif text-4xl md:text-5xl">
                                Our Collection
                            </h2>
                        </div>

                        <Link
                            href="/products"
                            className="text-xs uppercase tracking-[3px] text-[#8B684A] hover:text-[#29231E] transition"
                        >
                            View All Fragrances →
                        </Link>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div className="group">
                            <div className="h-[350px] bg-[#EDE5DA] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=85"
                                    alt="Elegant perfume collection"
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                />
                            </div>
                            <p className="text-xs tracking-[3px] uppercase text-[#A17B58] mt-6">
                                Signature Scents
                            </p>
                            <h3 className="font-serif text-2xl mt-2">
                                Timeless Elegance
                            </h3>
                        </div>

                        <div className="group">
                            <div className="h-[350px] bg-[#EDE5DA] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=85"
                                    alt="Luxury fragrance bottle"
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                />
                            </div>
                            <p className="text-xs tracking-[3px] uppercase text-[#A17B58] mt-6">
                                Unique Compositions
                            </p>
                            <h3 className="font-serif text-2xl mt-2">
                                Beyond Ordinary
                            </h3>
                        </div>

                        <div className="group">
                            <div className="h-[350px] bg-[#EDE5DA] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=85"
                                    alt="Premium perfume bottle"
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                />
                            </div>
                            <p className="text-xs tracking-[3px] uppercase text-[#A17B58] mt-6">
                                Premium Collection
                            </p>
                            <h3 className="font-serif text-2xl mt-2">
                                Lasting Impressions
                            </h3>
                        </div>

                    </div>

                    <div className="text-center mt-14">
                        <Link
                            href="/products"
                            className="inline-block bg-[#29231E] hover:bg-[#8B684A] text-white px-12 py-4 text-xs uppercase tracking-[3px] transition duration-300"
                        >
                            Shop All Fragrances
                        </Link>
                    </div>

                </div>
            </section>

            {/* PROMOTIONAL BANNER */}
            <section className="bg-[#29231E] py-24 px-6">

                <div className="max-w-4xl mx-auto text-center">

                    <p className="uppercase tracking-[5px] text-xs text-[#A17B58] mb-6">
                        Make It Unforgettable
                    </p>

                    <h2 className="font-serif text-4xl md:text-6xl text-[#F7F3ED] leading-tight mb-8">
                        Your Scent.
                        <br />
                        Your Signature.
                    </h2>

                    <p className="text-[#B8AA9A] leading-8 max-w-xl mx-auto mb-10">
                        The perfect fragrance is waiting to become
                        part of your story. Discover your next favorite scent.
                    </p>

                    <Link
                        href="/products"
                        className="inline-block bg-[#A17B58] hover:bg-[#B78D68] text-white px-10 py-4 text-xs uppercase tracking-[3px] transition duration-300"
                    >
                        Discover More
                    </Link>

                </div>

            </section>

            {/* NEWSLETTER */}
            <section className="py-24 px-6">

                <div className="max-w-2xl mx-auto text-center">

                    <p className="uppercase tracking-[5px] text-xs text-[#A17B58] mb-5">
                        Stay Inspired
                    </p>

                    <h2 className="font-serif text-3xl md:text-4xl mb-5">
                        A Little Luxury in Your Inbox
                    </h2>

                    <p className="text-sm text-[#796D62] leading-7 mb-9">
                        Be the first to discover new fragrances,
                        exclusive collections, and special offers.
                    </p>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="flex flex-col sm:flex-row gap-3"
                    >
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            required
                            className="flex-1 bg-transparent border border-[#CFC1B2] px-5 py-4 text-sm outline-none focus:border-[#8B684A]"
                        />

                        <button
                            type="submit"
                            className="bg-[#29231E] hover:bg-[#8B684A] text-white px-8 py-4 text-xs uppercase tracking-[2px] transition"
                        >
                            Subscribe
                        </button>
                    </form>

                    <p className="text-xs text-[#A69A8C] mt-5">
                        We respect your privacy. Unsubscribe anytime.
                    </p>

                </div>
            </section>

        </main>
    );
}
