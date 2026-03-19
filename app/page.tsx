import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles, Truck, Shield, Heart } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Chatbot } from '@/components/chatbot'
import { Button } from '@/components/ui/button'
import { products } from '@/lib/products'

const features = [
  {
    icon: Sparkles,
    title: "Chat Lieu Cao Cap",
    description: "San pham duoc lam tu chat lieu tot nhat"
  },
  {
    icon: Truck,
    title: "Giao Hang Nhanh",
    description: "Giao hang toan quoc trong 2-5 ngay"
  },
  {
    icon: Shield,
    title: "Bao Hanh 30 Ngay",
    description: "Doi tra mien phi trong 30 ngay"
  },
  {
    icon: Heart,
    title: "Thiet Ke Doc Quyen",
    description: "Mau ma doc dao, phong cach rieng"
  }
]

const categories = [
  {
    name: "Dam",
    slug: "Dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop"
  },
  {
    name: "Ao",
    slug: "Tops",
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=500&fit=crop"
  },
  {
    name: "Chan Vay",
    slug: "Skirts",
    image: "https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=400&h=500&fit=crop"
  },
  {
    name: "Ao Khoac",
    slug: "Outerwear",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop"
  }
]

export default function HomePage() {
  const featuredProducts = products.slice(0, 8)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-accent/20">
          <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-center lg:text-left">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-6">
                  Bo Suu Tap Moi 2024
                </span>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                  Kham Pha Ve Dep{' '}
                  <span className="text-primary">Sang Trong</span>{' '}
                  Cua Ban
                </h1>
                <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  The C.I.U mang den nhung thiet ke doc quyen, tinh te danh cho phu nu hien dai. Hay de chung toi dong hanh cung phong cach cua ban.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/products">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                      Mua Sắm Ngay
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8">
                      Lien He
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="relative aspect-[4/5] max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/30 rounded-3xl transform rotate-3"></div>
                  <Image
                    src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=750&fit=crop"
                    alt="Fashion model"
                    fill
                    className="object-cover rounded-3xl shadow-2xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-card border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Danh Muc San Pham
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Kham pha cac danh muc san pham da dang cua chung toi
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif text-xl font-semibold text-white">{category.name}</h3>
                    <span className="text-sm text-white/80 flex items-center mt-1 group-hover:text-primary transition-colors">
                      Xem them <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                  San Pham Noi Bat
                </h2>
                <p className="text-muted-foreground">
                  Nhung thiet ke duoc yeu thich nhat
                </p>
              </div>
              <Link href="/products" className="mt-4 md:mt-0">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Xem Tat Ca
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 via-accent/20 to-primary/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dang Ky Nhan Uu Dai Doc Quyen
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Nhan ngay ma giam gia 10% cho don hang dau tien va cap nhat bo suu tap moi nhat
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Nhap email cua ban"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6">
                Dang Ky
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
