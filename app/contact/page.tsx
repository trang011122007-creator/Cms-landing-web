"use client"

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Chatbot } from '@/components/chatbot'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

const contactInfo = [
  {
    icon: MapPin,
    title: "Dia Chi",
    details: ["123 Nguyen Hue", "Quan 1, TP. Ho Chi Minh"]
  },
  {
    icon: Phone,
    title: "Dien Thoai",
    details: ["0123 456 789", "0987 654 321"]
  },
  {
    icon: Mail,
    title: "Email",
    details: ["hello@theciu.vn", "support@theciu.vn"]
  },
  {
    icon: Clock,
    title: "Gio Mo Cua",
    details: ["Thu 2 - Thu 7: 9:00 - 21:00", "Chu Nhat: 10:00 - 20:00"]
  }
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Cam on ban da lien he! Chung toi se phan hoi som nhat.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-secondary via-background to-accent/20 py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Lien He Voi Chung Toi
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Chung toi luon san sang lang nghe va ho tro ban. Hay lien he ngay!
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  Gui Tin Nhan
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Ho va Ten
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Nguyen Van A"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        So Dien Thoai
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="0123 456 789"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Chu De
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Chon chu de</option>
                      <option value="order">Dat Hang</option>
                      <option value="support">Ho Tro</option>
                      <option value="return">Doi Tra</option>
                      <option value="feedback">Gop Y</option>
                      <option value="other">Khac</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Noi Dung
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Nhap noi dung tin nhan..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Gui Tin Nhan
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="bg-card rounded-xl border border-border p-6 hover:border-primary/30 transition-colors"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                      <info.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif font-semibold text-foreground mb-2">
                      {info.title}
                    </h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="bg-gradient-to-r from-primary/10 via-accent/20 to-primary/10 rounded-xl p-6 md:p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                  Ket Noi Voi Chung Toi
                </h3>
                <p className="text-muted-foreground mb-6">
                  Theo doi chung toi tren mang xa hoi de cap nhat nhung xu huong moi nhat!
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
                  >
                    <Instagram className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Instagram</span>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
                  >
                    <Facebook className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Facebook</span>
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-primary mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      123 Nguyen Hue, Quan 1, TP.HCM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
