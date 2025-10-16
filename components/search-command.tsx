"use client"

import { Search, Package, FileText, Phone, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function SearchCommand() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const handleSelect = (path: string) => {
    setOpen(false)
    router.push(path)
  }

  return (
    <>
      <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setOpen(true)}>
        <Search className="h-5 w-5" />
        <span className="sr-only">Search</span>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search products, pages, and more..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Products">
            <CommandItem onSelect={() => handleSelect("/shop")}>
              <Package className="mr-2 h-4 w-4" />
              <span>Dell 14" Latitude 7420</span>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/shop")}>
              <Package className="mr-2 h-4 w-4" />
              <span>Dell OptiPlex 3090 Ultra</span>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/shop")}>
              <Package className="mr-2 h-4 w-4" />
              <span>Dell 13.3" Latitude 5320</span>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/shop")}>
              <Package className="mr-2 h-4 w-4" />
              <span>Dell OptiPlex 7090 Ultra</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => handleSelect("/")}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Home</span>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/shop")}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Shop</span>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/contact")}>
              <Phone className="mr-2 h-4 w-4" />
              <span>Contact</span>
            </CommandItem>
            <CommandItem onSelect={() => handleSelect("/about")}>
              <Info className="mr-2 h-4 w-4" />
              <span>About Us</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Quick Actions">
            <CommandItem>
              <Package className="mr-2 h-4 w-4" />
              <span>Track Order</span>
            </CommandItem>
            <CommandItem>
              <Phone className="mr-2 h-4 w-4" />
              <span>Customer Support</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
