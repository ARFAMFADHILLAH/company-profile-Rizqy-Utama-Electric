'use client'

import React, { useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { companyInfo } from '@/app/data'
import { getBrandLogo } from '@/app/lib/brands'
import {
  SectionTitle,
  Header,
  Footer,
  FloatingWhatsApp,
  MarketplaceSection,
} from '@/components/ui'

// Category data for product page with merk logos
const productCategories = [
  {
    slug: 'ac',
    title: 'AC (Air Conditioner)',
    desc: 'AC Split, Cassette, Standing Floor, VRF, Inverter, Spare Part & Freon',
    brands: ['Daikin', 'Panasonic', 'Mitsubishi Electric', 'LG', 'Sharp', 'Gree'],
  },
  {
    slug: 'alat-ukur',
    title: 'Alat Ukur Listrik',
    desc: 'Multimeter, Clamp Meter, Insulation Tester, Earth Tester, Thermometer IR, Pressure Gauge',
    brands: ['Sanwa', 'Hioki', 'SEW', 'Lutron', 'Hozan', 'Goot', 'Appa', 'Sanfix', 'Owon'],
  },
  {
    slug: 'pompa',
    title: 'Pompa Air & Industri',
    desc: 'Pompa Celup, Jet Pump, Booster, Transfer, Submersible, Pompa Industri',
    brands: ['Grundfos', 'Ebara', 'Shimizu', 'Tsurumi', 'KSB'],
  },
  {
    slug: 'water-heater',
    title: 'Water Heater',
    desc: 'Pemanas Air Elektrik, Solar Water Heater, Gas Water Heater',
    brands: ['Ariston', 'Rheem', 'A.O. Smith', 'Ferroli'],
  },
  {
    slug: 'safety',
    title: 'Alat Safety (K3)',
    desc: 'Helm, Sepatu Safety, Sarung Tangan, Safety Harness, APAR, Masker & Kacamata',
    brands: ['3M', 'Honeywell', 'Krisbow', "King's", 'Dräger', 'MSA'],
  },
  {
    slug: 'material-elektrikal',
    title: 'Material Elektrikal',
    desc: 'Kabel (NYM, NYY, NYYHY), MCB, MCCB, Contactor, Trafo, Box Panel, Aksesoris',
    brands: ['Schneider Electric', 'ABB', 'Siemens', 'Legrand', 'Mitsubishi Electric', 'Panasonic'],
  },
]

export default function ProdukPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Category Navigation Anchor (Desktop) */}
      <nav className="hidden md:sticky top-[108px] z-40 bg-white border-b border-line px-4 py-3" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
        <div className="container-main">
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => {
                  setActiveCategory(cat.slug)
                  const el = document.getElementById(cat.slug)
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${activeCategory === cat.slug ? 'bg-navy text-white' : 'bg-surface text-navy hover:bg-navy-50'}`}
                style={{ border: '1px solid var(--border)' }}
                aria-pressed={activeCategory === cat.slug}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Category Nav */}
      <nav className="md:hidden sticky top-[108px] z-40 bg-white border-b border-line px-4 py-2" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
          {productCategories.map((cat) => (
            <button
              key={cat.slug}
              style={{
                flex: '0 0 auto',
                scrollSnapAlign: 'start',
                padding: '8px 16px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: activeCategory === cat.slug ? '#fff' : 'var(--navy)',
                background: activeCategory === cat.slug ? 'var(--navy)' : 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '999px',
                whiteSpace: 'nowrap',
              }}
              onClick={() => {
                setActiveCategory(cat.slug)
                const el = document.getElementById(cat.slug)
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Produk */}
      <section id="produk-hero" style={{ background: 'var(--white)', paddingTop: '160px', paddingBottom: '56px' }}>
        <div className="container-main">
          <div style={{ maxWidth: '720px' }}>
            <h1 style={{
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              color: 'var(--navy)',
              marginBottom: '16px',
            }}>
              Kategori Produk
            </h1>
            <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, color: 'var(--body)', maxWidth: '600px' }}>
              Produk dari brand untuk kebutuhan industri, komersial, dan residensial. Pilih kategori untuk melihat produk dan merek yang tersedia.
            </p>
          </div>
        </div>
      </section>

      {/* Category Sections */}
      {productCategories.map((cat, catIdx) => (
        <section
          key={cat.slug}
          id={cat.slug}
          className="section-py"
          style={{ background: 'var(--white)' }}
        >
          <div className="container-main">
            {/* Category Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
              <div>
                <h2 style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  fontWeight: 700,
                  color: 'var(--navy)',
                  lineHeight: 1.2,
                }}>
                  {cat.title}
                </h2>
              </div>
            </div>

            {/* Category Description */}
            <p style={{ color: 'var(--body)', fontSize: '0.9375rem', lineHeight: 1.65, maxWidth: '600px', marginBottom: '32px' }}>
              {cat.desc}
            </p>

            {/* Brand Logos for this category */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--navy)', marginBottom: '16px', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
                Merek Tersedia
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                {cat.brands.map((brand, idx) => {
                  const logo = getBrandLogo(brand)

                  return (
                    <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', height: '48px' }}>
                      {logo ? (
                        <img
                          src={logo}
                          alt=""
                          width={96}
                          height={28}
                          style={{ height: '28px', width: 'auto', objectFit: 'contain' }}
                          loading="lazy"
                          onError={(e) => { e.currentTarget.style.display = 'none' }}
                        />
                      ) : null}
                      <span style={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.875rem', whiteSpace: 'nowrap' }}>{brand}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="product-category-actions">
              <a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ color: '#fff' }}>
                <MessageCircle className="w-4 h-4" />
                Tanya via WhatsApp
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </a>
              <a href="#marketplace" className="btn-outline-navy">Lihat di Marketplace</a>
            </div>
          </div>
        </section>
      ))}

      {/* Marketplace Section */}
      <section id="marketplace" className="section-py" style={{ background: 'var(--white)' }}>
        <div className="container-main">
          <SectionTitle
            eyebrow="BELANJA DI MARKETPLACE RESMI"
            title="Transaksi Aman di Platform Favorit Anda"
            subtitle="Produk tersedia di toko resmi kami di empat marketplace. Transaksi mengikuti ketentuan masing-masing platform."
          />
          <MarketplaceSection />
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section id="cta-whatsapp" style={{ background: 'var(--navy)', position: 'relative', overflow: 'hidden', paddingTop: '64px', paddingBottom: '64px', color: '#fff' }}>
        <div className="container-main relative z-10 text-center">
          <h2 style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: '16px' }}>Butuh Konsultasi Cepat?</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.125rem', marginBottom: '32px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
            Tim kami siap membantu via WhatsApp. Balasan cepat, gratis konsultasi awal.
          </p>
          <a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-accent" style={{ fontSize: '1rem', padding: '14px 32px', color: '#fff', gap: '8px' }}>
            <MessageCircle className="w-5 h-5" />
            Chat WhatsApp Sekarang
          </a>
        </div>
      </section>

      {/* Footer */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}