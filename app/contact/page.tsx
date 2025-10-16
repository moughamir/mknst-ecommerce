import { Mail, Phone, MapPin, LinkIcon } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container px-4 py-12 md:px-6">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Contact Us</h1>
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Left Column */}
          <div>
            <h2 className="mb-6 text-2xl font-semibold">Leave Us a Message</h2>
          </div>

          {/* Right Column - Contact Info */}
          <div className="space-y-6">
            <div>
              <p className="mb-6 text-muted-foreground">
                At <span className="font-semibold text-foreground">Mknst</span>, we're here to help with orders,
                returns, product info, or warranty claims.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Email:</p>
                  <a href="mailto:contact@mknst.com" className="text-muted-foreground hover:text-foreground">
                    contact@mknst.com
                  </a>
                  <p className="text-sm text-muted-foreground">(respond within 24h, Mon–Fri)</p>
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
                  <p className="text-muted-foreground">LAURA SETTERFIELD LTD, 50 Mosslea Road, London SE20 7BP, UK</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LinkIcon className="mt-1 h-5 w-5" />
                <div>
                  <p className="font-medium">Contact Form:</p>
                  <p className="text-muted-foreground">Use our online form for quick messages</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 rounded-lg bg-muted p-4">
              <span className="text-2xl">🌱</span>
              <p className="text-sm font-medium">Mknst – Easy and reliable lawn care!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
