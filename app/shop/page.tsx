import { ProductGrid } from "@/components/product-grid"
import { featuredProducts } from "@/lib/products"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ShopPage() {
  // In a real app, this would be dynamic
  const totalResults = 33315

  return (
    <div className="container px-4 py-12 md:px-6">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Shop</h1>
        <p className="text-muted-foreground">
          State the biggest use case of your product. Briefly expand on how this will help your customers.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing 1-9 of {totalResults.toLocaleString()} results</p>
        <Select defaultValue="default">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default sorting</SelectItem>
            <SelectItem value="popularity">Sort by popularity</SelectItem>
            <SelectItem value="rating">Sort by average rating</SelectItem>
            <SelectItem value="latest">Sort by latest</SelectItem>
            <SelectItem value="price-low">Sort by price: low to high</SelectItem>
            <SelectItem value="price-high">Sort by price: high to low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Product Grid */}
      <ProductGrid products={featuredProducts} columns={4} />

      {/* Pagination */}
      <div className="mt-12 flex items-center justify-center gap-2">
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">1</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">2</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">3</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">4</button>
        <span className="px-2">...</span>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">3,700</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">3,701</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">3,702</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted">→</button>
      </div>
    </div>
  )
}
