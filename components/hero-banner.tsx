import { Button } from "@/components/ui/button"
import Link from "next/link"

interface HeroBannerProps {
  title: string
  description: string
  buttonText: string
  buttonHref: string
  backgroundImage: string
  variant?: "primary" | "secondary"
}

export function HeroBanner({
  title,
  description,
  buttonText,
  buttonHref,
  backgroundImage,
  variant = "primary",
}: HeroBannerProps) {
  return (
    <section className="relative w-full overflow-hidden">
      <div
        className="relative h-[400px] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="container relative flex h-full items-center px-4 md:px-6">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
            <p className="text-base text-foreground/90 md:text-lg">{description}</p>
            <Button
              asChild
              variant="outline"
              className={
                variant === "primary"
                  ? "border-2 border-white bg-transparent text-foreground hover:bg-white/10"
                  : "border-2 border-green-600 bg-transparent text-foreground hover:bg-green-600/10"
              }
            >
              <Link href={buttonHref}>{buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
