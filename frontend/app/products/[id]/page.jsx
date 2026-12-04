import { Suspense } from "react";
import Product from "@/components/products/Product";

export default function page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Product />
        </Suspense>
    );
}
