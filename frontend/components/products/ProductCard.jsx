import Link from "next/link"

export default function ProductCard({ product }) {
    return (
        <>
            <article className="group">

                {/* Image */}
                <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EDE4D9]">
                        {product.product_images?.length > 0 ? (
                            <img
                                src={product.product_images[0].image}
                                alt={product.name}
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-sm text-[#A49A8E]">
                                No image available
                            </div>
                        )}

                        <span
                            className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${product.in_stock
                                ? "bg-white text-[#71816A]"
                                : "bg-white text-[#A94F25]"
                                }`}
                        >
                            {product.in_stock ? "In Stock" : "Sold Out"}
                        </span>
                    </div>
                </Link>

                {/* Details */}
                <div className="pt-5">
                    <h2 className="truncate text-lg font-semibold text-[#28231F] transition-colors group-hover:text-[#C96B3B]">
                        {product.brand.name}
                    </h2>

                    <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-6 text-[#858077]">
                        {product.name}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                        <span className="text-xl font-semibold tracking-tight text-[#28231F]">
                            {product.price}
                        </span>
                    </div>
                </div>
            </article>
        </>
    )
}
