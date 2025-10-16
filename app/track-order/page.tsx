"use client"

import type React from "react"

import { useState } from "react"
import { PageTemplate } from "@/components/page-template"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Truck, CheckCircle } from "lucide-react"

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [email, setEmail] = useState("")
  const [tracking, setTracking] = useState<any>(null)

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate tracking data
    setTracking({
      orderNumber: orderNumber,
      status: "In Transit",
      estimatedDelivery: "March 25, 2025",
      timeline: [
        { status: "Order Placed", date: "March 20, 2025", completed: true },
        { status: "Processing", date: "March 21, 2025", completed: true },
        { status: "Shipped", date: "March 22, 2025", completed: true },
        { status: "In Transit", date: "March 23, 2025", completed: true },
        { status: "Out for Delivery", date: "March 25, 2025", completed: false },
        { status: "Delivered", date: "March 25, 2025", completed: false },
      ],
    })
  }

  return (
    <PageTemplate title="Track Your Order" description="Enter your order number and email to track your shipment">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Order Tracking</CardTitle>
            <CardDescription>Track your order status in real-time</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTrack} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="orderNumber">Order Number</Label>
                <Input
                  id="orderNumber"
                  placeholder="e.g., MKN-123456"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Track Order
              </Button>
            </form>
          </CardContent>
        </Card>

        {tracking && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Order #{tracking.orderNumber}</CardTitle>
              <CardDescription>
                Status: <span className="font-semibold text-foreground">{tracking.status}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6 rounded-lg bg-muted p-4">
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="h-5 w-5" />
                  <span>Estimated Delivery: {tracking.estimatedDelivery}</span>
                </div>
              </div>

              <div className="space-y-4">
                {tracking.timeline.map((item: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          item.completed ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        {item.completed ? <CheckCircle className="h-5 w-5" /> : <Package className="h-5 w-5" />}
                      </div>
                      {index < tracking.timeline.length - 1 && (
                        <div className={`h-12 w-0.5 ${item.completed ? "bg-primary" : "bg-muted"}`} />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <p className={`font-medium ${item.completed ? "text-foreground" : "text-muted-foreground"}`}>
                        {item.status}
                      </p>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </PageTemplate>
  )
}
