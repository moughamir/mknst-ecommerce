import { Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="container px-4 py-12 md:px-6">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">About us</h1>
      </div>

      <div className="mx-auto max-w-4xl space-y-12">
        {/* Welcome Section */}
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Welcome to Tagra!</h2>
          <p className="text-muted-foreground">
            At <span className="font-semibold text-foreground">Tagra</span>, we are passionate about helping you
            maintain a beautiful and well-kept lawn. We specialize in high-quality{" "}
            <span className="font-semibold text-foreground">lawn mowers</span> and garden equipment, designed for
            reliability, efficiency, and ease of use.
          </p>
        </section>

        <hr className="border-border" />

        {/* Our Story */}
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Our Story</h2>
          <p className="text-muted-foreground">
            Founded under <span className="font-semibold text-foreground">LAURA SETTERFIELD LTD</span>, Mknst was
            created to provide homeowners and gardening enthusiasts with durable, innovative, and affordable lawn care
            solutions. Our mission is to make lawn maintenance simple, safe, and enjoyable.
          </p>
        </section>

        <hr className="border-border" />

        {/* Our Mission */}
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Our Mission</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-2">
              <span>•</span>
              <span>
                Deliver <span className="font-semibold text-foreground">premium-quality lawn mowers</span> that meet the
                highest standards of performance and safety.
              </span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>
                Provide exceptional <span className="font-semibold text-foreground">customer service</span>, ensuring a
                smooth shopping experience from order to delivery.
              </span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Continuously innovate and offer the latest technology in garden care equipment.</span>
            </li>
          </ul>
        </section>

        <hr className="border-border" />

        {/* Why Choose Mknst */}
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Why Choose Tagra?</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-2">
              <span>•</span>
              <span>
                <span className="font-semibold text-foreground">Reliable Products:</span> All our lawn mowers are
                carefully tested for durability and efficiency.
              </span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>
                <span className="font-semibold text-foreground">Fast & Secure Shipping:</span> We process orders within
                1–2 business days and ensure safe delivery.
              </span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>
                <span className="font-semibold text-foreground">Customer Satisfaction:</span> Our return, refund, and
                support policies are designed to make your experience worry-free.
              </span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>
                <span className="font-semibold text-foreground">Trusted Company:</span> Operated by{" "}
                <span className="font-semibold text-foreground">LAURA SETTERFIELD LTD</span>, a registered UK company
                (Company Number: 15999619).
              </span>
            </li>
          </ul>
        </section>

        <hr className="border-border" />

        {/* Connect With Us */}
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Connect With Us</h2>
          <p className="mb-6 text-muted-foreground">
            We value every customer and are here to answer your questions or help with your orders.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Email:</p>
                <a href="mailto:contact@tagra.com" className="text-muted-foreground hover:text-foreground">
                  contact@tagra.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5" />
              <div>
                <p className="font-medium">Phone:</p>
                <p className="text-muted-foreground">+44 7874 485661</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium">Address:</p>
                <p className="text-muted-foreground">50 Mosslea Road, London SE20 7BP, United Kingdom</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🔗</span>
              <div>
                <Link href="/contact" className="font-medium text-foreground hover:underline">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 rounded-lg bg-muted p-4">
            <span className="text-2xl">🌱</span>
            <p className="text-sm font-medium">Tagra – Making Lawn Care Easy, Efficient, and Enjoyable!</p>
          </div>
        </section>
      </div>
    </div>
  )
}
