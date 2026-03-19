import { Product } from '@/context/cart-context'

export const products: Product[] = [
  {
    id: 1,
    name: "Elegant Silk Dress",
    price: 1890000,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    category: "Dresses",
    description: "A beautiful silk dress perfect for special occasions. Features a flattering A-line silhouette with delicate detailing."
  },
  {
    id: 2,
    name: "Classic Blouse",
    price: 650000,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=500&fit=crop",
    category: "Tops",
    description: "Timeless white blouse crafted from premium cotton. Perfect for both office and casual settings."
  },
  {
    id: 3,
    name: "Floral Midi Skirt",
    price: 890000,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0uj68?w=400&h=500&fit=crop",
    category: "Skirts",
    description: "Romantic floral print midi skirt with a flowing silhouette. Ideal for summer outings."
  },
  {
    id: 4,
    name: "Lace Evening Gown",
    price: 2450000,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop",
    category: "Dresses",
    description: "Stunning lace evening gown with intricate detailing. Perfect for galas and formal events."
  },
  {
    id: 5,
    name: "Cashmere Cardigan",
    price: 1250000,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop",
    category: "Outerwear",
    description: "Luxuriously soft cashmere cardigan in a versatile neutral tone. A wardrobe essential."
  },
  {
    id: 6,
    name: "High-Waist Trousers",
    price: 950000,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop",
    category: "Pants",
    description: "Elegant high-waist trousers with a tailored fit. Sophisticated style for any occasion."
  },
  {
    id: 7,
    name: "Pearl Button Blouse",
    price: 780000,
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop",
    category: "Tops",
    description: "Feminine blouse with delicate pearl buttons and soft fabric. Elegance in every detail."
  },
  {
    id: 8,
    name: "Pleated Maxi Dress",
    price: 1650000,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
    category: "Dresses",
    description: "Flowing pleated maxi dress with ethereal movement. Perfect for special occasions."
  },
  {
    id: 9,
    name: "Satin Camisole",
    price: 450000,
    image: "https://images.unsplash.com/photo-1485968579169-a6d388e88eb2?w=400&h=500&fit=crop",
    category: "Tops",
    description: "Luxurious satin camisole with delicate lace trim. Versatile piece for layering or wearing alone."
  },
  {
    id: 10,
    name: "Wool Blazer",
    price: 1850000,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
    category: "Outerwear",
    description: "Tailored wool blazer with a modern cut. Effortless sophistication for any setting."
  },
  {
    id: 11,
    name: "Wrap Dress",
    price: 1350000,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop",
    category: "Dresses",
    description: "Classic wrap dress in a flattering silhouette. Timeless design that suits every body type."
  },
  {
    id: 12,
    name: "Ruffle Skirt",
    price: 720000,
    image: "https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=400&h=500&fit=crop",
    category: "Skirts",
    description: "Playful ruffle skirt with feminine details. Perfect for adding elegance to your wardrobe."
  }
]

export const categories = ["All", "Dresses", "Tops", "Skirts", "Pants", "Outerwear"]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price)
}

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products
  return products.filter(p => p.category === category)
}
