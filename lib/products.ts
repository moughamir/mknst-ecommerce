export interface Product {
  id: string
  name: string
  description: string
  price: string
  image: string
}

export const featuredProducts: Product[] = [
  {
    id: "1",
    name: 'Dell 14" Latitude 7420 Laptop, Intel Core i5-1145G7, 16GB RAM, 512GB SSD (Carbon Fiber)',
    description: "Intel Core i5-1145G7, 16GB RAM, 512GB SSD",
    price: "$291.52",
    image: "/dell-laptop-windows.jpg",
  },
  {
    id: "2",
    name: "Dell OptiPlex 3090 Ultra BTX Thin Client Computer Intel Core i5-1145G7, 8GB RAM, 256GB SSD",
    description: "Intel Core i5-1145G7, 8GB RAM, 256GB SSD",
    price: "$228.48",
    image: "/dell-desktop-tower.jpg",
  },
  {
    id: "3",
    name: 'Dell 13.3" Latitude 5320 2-in-1 Touchscreen Laptop, Intel Core i5-1135G7, 8GB RAM, 256GB SSD',
    description: "Intel Core i5-1135G7, 8GB RAM, 256GB SSD",
    price: "$207.36",
    image: "/dell-laptop-touchscreen.jpg",
  },
  {
    id: "4",
    name: "Dell OptiPlex 7090 Ultra Thin Client Computer (Intel Core i5-1145G7, 16GB RAM, 256GB SSD",
    description: "Intel Core i5-1145G7, 16GB RAM, 256GB SSD",
    price: "$476.48",
    image: "/dell-desktop-tower-black.jpg",
  },
  {
    id: "5",
    name: 'Dell 14" Latitude 5420 Multitouch Laptop, Intel Core i7-1185G7, 16GB RAM, 512GB SSD',
    description: "Intel Core i7-1185G7, 16GB RAM, 512GB SSD",
    price: "$295.36",
    image: "/dell-laptop-windows-screen.jpg",
  },
  {
    id: "6",
    name: 'Dell 14" Latitude 3420 Laptop, Intel Core i7-1165G7, 8GB RAM, 256GB SSD',
    description: "Intel Core i7-1165G7, 8GB RAM, 256GB SSD",
    price: "$220.48",
    image: "/dell-laptop-teal-wallpaper.jpg",
  },
  {
    id: "7",
    name: 'Dell 14" Latitude 9420 Laptop, Intel Core i7-1185G7, 16GB RAM, 256GB SSD',
    description: "Intel Core i7-1185G7, 16GB RAM, 256GB SSD",
    price: "$624.00",
    image: "/dell-laptop-abstract-wallpaper.jpg",
  },
  {
    id: "8",
    name: 'Dell 14" Latitude 5421 Laptop, Intel Core i5-11500H, 8GB RAM, 256GB SSD',
    description: "Intel Core i5-11500H, 8GB RAM, 256GB SSD",
    price: "$571.52",
    image: "/dell-laptop-colorful-wallpaper.jpg",
  },
]
