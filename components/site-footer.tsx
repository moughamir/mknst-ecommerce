"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Our Policies */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Our Policies</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/returns" className="transition-colors hover:text-foreground">
                  Return and Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="transition-colors hover:text-foreground">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-foreground">
                  Contact Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/billing" className="transition-colors hover:text-foreground">
                  Billing Terms And Conditions
                </Link>
              </li>
              <li>
                <Link href="/cancellation" className="transition-colors hover:text-foreground">
                  Order Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/secure-payment" className="transition-colors hover:text-foreground">
                  Secure Payment
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="transition-colors hover:text-foreground">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-foreground">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="mb-4 text-sm font-semibold">Contact Details</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Business Address:</span> 50 Mosslea Road, London SE20 7BP,
                United Kingdom
              </p>
              <p>
                <span className="font-medium text-foreground">Email:</span>{" "}
                <a href="mailto:contact@mknst.com" className="transition-colors hover:text-foreground">
                  contact@mknst.com
                </a>
              </p>
              <p>
                <span className="font-medium text-foreground">Phone:</span> +447874485661
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-8 md:mt-12 md:flex-row">
          <p className="text-sm text-muted-foreground">© 2025 Mknst.</p>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Facebook className="h-4 w-4" />
              <span className="sr-only">Facebook</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Twitter className="h-4 w-4" />
              <span className="sr-only">Twitter</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Instagram className="h-4 w-4" />
              <span className="sr-only">Instagram</span>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
