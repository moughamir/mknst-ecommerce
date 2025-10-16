import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

interface ProductCardProps {
  id: string
  name: string
  description: string
  price: string
  image: string
}

export function ProductCard({ name, description, price, image }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-3 p-4">
        <div className="w-full space-y-2">
          <h3 className="line-clamp-2 text-sm font-medium leading-tight">{name}</h3>
          <p className="line-clamp-2 text-xs text-muted-foreground">{description}</p>
          <p className="text-base font-semibold">{price}</p>
        </div>
        <Button className="w-full bg-black text-white hover:bg-black/90">Buy Now</Button>
      </CardFooter>
    </Card>
  )
}
