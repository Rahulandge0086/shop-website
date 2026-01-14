import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductDetails } from "@/components/product-details"
import { RelatedProducts } from "@/components/related-products"

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="min-h-screen flex flex-col mt-10">
      <Navigation />
      <main className="flex-1">
        <ProductDetails productId={params.id} />
        <RelatedProducts />
      </main>
      <Footer />
    </div>
  )
}
