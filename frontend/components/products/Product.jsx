"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/api.js";

export default function Product() {
    const params = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        async function fetchSpecificProduct() {
            try {
                const response = await api.get(`products/${params.id}/`);
                setProduct(response.data);
            } catch (error) {
                setError("Unable to load this fragrance.");
            } finally {
                setLoading(false);
            }
        }

        fetchSpecificProduct();
    }, [params.id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F7F3ED] text-[#8B684A]">
                Loading fragrance...
            </div>
        );
    }

    if (error || !product) {
        return (
            <main className="min-h-screen bg-[#F7F3ED] flex items-center justify-center px-6">

                <div className="max-w-md w-full text-center">

                    <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-[#EDE5DA] flex items-center justify-center">
                        <span className="text-3xl text-[#8B684A]">✦</span>
                    </div>

                    <p className="text-xs uppercase tracking-[5px] text-[#A17B58] mb-5">
                        The Art of Fragrance
                    </p>

                    <h1 className="text-3xl font-serif text-[#29231E] mb-4">
                        Something went wrong
                    </h1>

                    <p className="text-[#796D62] leading-7 mb-8">
                        We couldn't find the fragrance you're looking for.
                    </p>
                </div>
            </main>
        );
    }

    const images = product.product_images || [];
    const currentImage = images[selectedImage]?.image;

    return (
        <main className="min-h-screen bg-[#F7F3ED] px-6 py-16">
            <div className="max-w-6xl mx-auto">

                {/* Breadcrumb */}
                <p className="text-sm text-[#968777] mb-10 tracking-wide">
                    Home / Fragrances /{" "}
                    <span className="text-[#8B684A]">{product.name}</span>
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">

                    {/* Product Gallery */}
                    <div>
                        {/* Main Image */}
                        <div className="bg-[#EDE5DA] w-full aspect-square flex items-center justify-center overflow-hidden">
                            {currentImage ? (
                                <img
                                    src={currentImage}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                />
                            ) : (
                                <span className="text-[#8B684A]">
                                    No image available
                                </span>
                            )}
                        </div>

                        {/* Image Thumbnails */}
                        {images.length > 1 && (
                            <div className="flex gap-4 mt-5 overflow-x-auto pb-2">
                                {images.map((image, index) => (
                                    <button
                                        key={image.id || index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`shrink-0 w-20 h-20 bg-[#EDE5DA] overflow-hidden border-2 transition ${selectedImage === index
                                            ? "border-[#8B684A]"
                                            : "border-transparent"
                                            }`}
                                    >
                                        <img
                                            src={image.image}
                                            alt={`${product.name} ${index + 1}`}
                                            className="w-full h-full object-contain"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Information */}
                    <div className="py-4 md:py-8">

                        <p className="text-xs uppercase tracking-[5px] text-[#A17B58] mb-6">
                            The Art of Fragrance
                        </p>

                        <h1 className="text-4xl md:text-5xl font-serif text-[#29231E] leading-tight mb-6">
                            {product.name}
                        </h1>

                        <div className="w-16 h-px bg-[#A17B58] mb-7" />

                        <p className="text-[#796D62] leading-8 text-base mb-8">
                            {product.description}
                        </p>

                        <p className="text-3xl font-serif text-[#8B684A] mb-8">
                            EGP {Number(product.price).toLocaleString("en-EG")}
                        </p>

                        <div className="mb-9">
                            {product.in_stock ? (
                                <span className="text-sm text-[#667653]">
                                    ● Available
                                </span>
                            ) : (
                                <span className="text-sm text-red-700">
                                    ● Out of Stock
                                </span>
                            )}
                        </div>

                        <button
                            disabled={!product.in_stock}
                            className="w-full md:w-80 bg-[#29231E] hover:bg-[#8B684A] text-white py-4 uppercase tracking-[3px] text-xs transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Add to Cart
                        </button>

                        <p className="text-xs text-[#968777] mt-6 tracking-wide">
                            A fragrance that leaves a lasting impression.
                        </p>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-[#DED4C8] mt-20 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

                    <div>
                        <h3 className="font-serif text-lg text-[#29231E] mb-2">
                            Timeless Elegance
                        </h3>
                        <p className="text-sm text-[#968777]">
                            Discover your signature scent.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-serif text-lg text-[#29231E] mb-2">
                            Quality Fragrances
                        </h3>
                        <p className="text-sm text-[#968777]">
                            Carefully selected fragrances.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-serif text-lg text-[#29231E] mb-2">
                            Your Signature
                        </h3>
                        <p className="text-sm text-[#968777]">
                            A scent that tells your story.
                        </p>
                    </div>

                </div>
            </div>
        </main>
    );
}
