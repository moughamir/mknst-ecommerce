"use client"

import Link from "next/link"
import { CartDrawer } from "@/components/cart-drawer"
import { AccountDialog } from "@/components/account-dialog"
import { SearchCommand } from "@/components/search-command"
import { MobileNav } from "@/components/mobile-nav"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Mobile Menu */}
        <div className="flex items-center gap-2 md:hidden">
          <MobileNav />
        </div>

        {/* Left Navigation - Desktop */}
        <nav className="hidden flex-1 items-center gap-4 md:flex lg:gap-6">
          <Link href="/" className="text-sm font-medium transition-colors hover:text-foreground/80">
            Home
          </Link>
          <Link href="/shop" className="text-sm font-medium transition-colors hover:text-foreground/80">
            Shop
          </Link>
          <Link href="/track-order" className="text-sm font-medium transition-colors hover:text-foreground/80">
            Track Order
          </Link>
          <Link href="/contact" className="text-sm font-medium transition-colors hover:text-foreground/80">
            Contact
          </Link>
          <Link href="/about" className="text-sm font-medium transition-colors hover:text-foreground/80">
            About us
          </Link>
        </nav>

        {/* Centered Logo */}
        <Link href="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="text-lg font-semibold md:text-xl">Tagra</span>
        </Link>

        {/* Right Actions */}
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <SearchCommand />
          <AccountDialog />
          <Button variant="ghost" size="icon" asChild>
            <Link href="/settings">
              <Settings className="h-[1.2rem] w-[1.2rem]" />
              <span className="sr-only">Settings</span>
            </Link>
          </Button>
          <CartDrawer />
        </div>
      </div>
    </header>
  )
}
