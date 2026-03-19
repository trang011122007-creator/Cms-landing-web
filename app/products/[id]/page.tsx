"use client"

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ShoppingBag, Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Chatbot } from '@/components/chatbot'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/cart-context'
import { products, formatPrice, getProductById } from '@/lib/products'
import { toast } from 'sonner'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params)
  const { addToCart } = useCart()
  const product = getProductById(parseInt(id))

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-2xl font-bold mb-4">San pham khong ton tai</h1>
            <Link href="/products">
              <Button>Quay lai cua hang</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product)
    toast.success(`Da them ${product.name} vao gio hang`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Trang Chu</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">San Pham</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Product Details */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6">
                <span className="text-sm text-primary font-medium">{product.category}</span>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                  {product.name}
                </h1>
                <p className="text-3xl font-bold text-primary">
                  {formatPrice(product.price)}
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description || 'San pham thoi trang cao cap, thiet ke tinh te, chat lieu tot, phu hop voi nhieu phong cach.'}
              </p>

              {/* Size Selection */}
              <div className="mb-8">
                <h3 className="font-medium mb-3">Kich Co</h3>
                <div className="flex gap-3">
                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      className="w-12 h-12 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-colors font-medium"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Them Vao Gio
                </Button>
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-2">
                    <Truck className="h-5 w-5" />
                  </div>
                  <p className="text-xs text-muted-foreground">Giao hang nhanh</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-2">
                    <RotateCcw className="h-5 w-5" />
                  </div>
                  <p className="text-xs text-muted-foreground">Doi tra 30 ngay</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-2">
                    <Shield className="h-5 w-5" />
                  </div>
                  <p className="text-xs text-muted-foreground">Bao hanh chinh hang</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16 md:mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
                San Pham Tuong Tu
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
