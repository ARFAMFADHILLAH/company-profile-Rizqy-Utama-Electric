'use client'

import React, { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Header, Footer, FloatingWhatsApp, BrandMarquee, ScrollReveal } from '@/components/ui'
import { brandCategories } from '@/lib/brands'

export default function BrandPage() {
  const [activeTab, setActiveTab] = useState<string>('all')

  const alatUkurCategory = brandCategories.find(c => c.id === 'alat-ukur')
  const otherCategories = brandCategories.filter(c => c.id !== 'alat-ukur')

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Brand */}
      <section
        id="brand-hero"
        style={{
          background: 'var(--surface)',
          paddingTop: '160px',
          paddingBottom: '96px',
        }}
      >
        <div className="container-main">
          <div style={{ maxWidth: '800px' }}>
            <ScrollReveal delay={0.1} direction="up" distance={20}>
              <span
                className="inline-flex items-center gap-2 bg-orange-50 text-orange-text px-3 py-1 rounded-pill text-sm font-semibold"
                style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  marginBottom: '16px',
                }}
              >
                <span className="w-4 h-4">🏷️</span>
                BRAND KAMI
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.2} direction="up" distance={20}>
              <h1
                style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: 'var(--navy)',
                  marginBottom: '16px',
                }}
              >
                Merek untuk kebutuhan industri dan rumah
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.3} direction="up" distance={20}>
              <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, color: 'var(--body)', maxWidth: '600px', marginBottom: '24px' }}>
                Kami menyediakan produk dari merek yang tersedia untuk kebutuhan industri, bisnis, dan rumah. Pilih kategori untuk melihat merek yang kami sediakan.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Alat Ukur Carousel */}
      <ScrollReveal delay={0.2} direction="up" distance={20}>
        <section
          id="brand-alat-ukur"
          className="section-py"
          style={{ background: 'var(--white)' }}
        >
        <div className="container-main">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '32px',
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-2 bg-orange-50 text-orange-text px-3 py-1 rounded-pill text-sm font-semibold"
                style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  marginBottom: '8px',
                }}
              >
                <span className="w-4 h-4">📏</span>
                ALAT UKUR LISTRIK
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  fontWeight: 700,
                  color: 'var(--navy)',
                  lineHeight: 1.2,
                  marginBottom: '8px',
                }}
              >
                9 Merek Alat Ukur Listrik
              </h2>
              <p
                style={{
                  fontSize: '0.9375rem',
                  lineHeight: 1.65,
                  color: 'var(--body)',
                  maxWidth: '560px',
                  marginTop: '8px',
                }}
              >
                Sembilan merek alat ukur listrik yang tersedia di Rizqy Utama Electric.
              </p>
            </div>
            <a href="/produk" className="btn-text">
              Lihat kategori produk
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>

          {/* Alat Ukur Carousel - 9 brands */}
          <div style={{ minHeight: '120px', position: 'relative', overflow: 'hidden' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'nowrap',
                gap: '48px',
                alignItems: 'center',
                justifyContent: 'flex-start',
                minHeight: '120px',
                padding: '0 24px',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {alatUkurCategory && alatUkurCategory.brands.map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  style={{
                    flex: '0 0 auto',
                    scrollSnapAlign: 'start',
                    minWidth: '160px',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{ minWidth: '140px', display: 'flex', justifyContent: 'center' }}>
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      width={160}
                      height={56}
                      style={{ width: 'auto', height: '56px', maxWidth: '100%', objectFit: 'contain' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Other Categories - Marquee per Category */}
      <ScrollReveal delay={0.3} direction="up" distance={20}>
        <section
        id="brand-other"
        className="section-py"
        style={{ background: 'var(--surface)' }}
      >
        <div className="container-main">
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '32px',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
              style={{
                background: activeTab === 'all' ? 'var(--navy)' : '#fff',
                color: activeTab === 'all' ? '#fff' : 'var(--navy)',
                border: '1px solid var(--border)',
              }}
            >
              Semua Kategori
            </button>
            {otherCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                style={{
                  background: activeTab === cat.id ? 'var(--navy)' : '#fff',
                  color: activeTab === cat.id ? '#fff' : 'var(--navy)',
                  border: '1px solid var(--border)',
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-12">
            {otherCategories.map((cat) => (
              <div key={cat.id}>
                <BrandMarquee
                  title={cat.title}
                  brands={cat.brands}
                  visible={activeTab === 'all' || activeTab === cat.id}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}