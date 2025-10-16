import { HeroBanner } from "@/components/hero-banner"
import { ProductGrid } from "@/components/product-grid"
import { featuredProducts } from "@/lib/products"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroBanner
        title="Up to 50% off!"
        description="Don't miss out on some very special items at extraordinary sale prices. For a limited time!"
        buttonText="Shop Now"
        buttonHref="/shop"
        backgroundImage="/green-outdoor-nature-blurred-background.jpg"
        variant="primary"
      />

      {/* Products Section */}
      <section className="container px-4 py-16 md:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">Our latest items</h2>
        <ProductGrid products={featuredProducts} columns={4} />
      </section>

      {/* Secondary Banner */}
      <HeroBanner
        title="Why Mknst?"
        description="We do things that are good for our mind, body and offering, superb support and a secure checkout you're in good hands."
        buttonText="Shop Now"
        buttonHref="/shop"
        backgroundImage="/colorful-garden-landscape-flowers.jpg"
        variant="secondary"
      />
    </div>
  )
}
