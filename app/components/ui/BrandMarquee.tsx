'use client'

import React from 'react'

interface BrandMarqueeProps {
  brands: { name: string; logo: string }[]
  title: string
  visible?: boolean
}

export function BrandMarquee({ brands, title, visible = false }: BrandMarqueeProps) {
  const doubledBrands = [...brands, ...brands]

  return (
    <div style={{ display: visible ? 'block' : 'none' }}>
      <h3
        style={{
          fontSize: '1.125rem',
          fontWeight: 700,
          color: 'var(--navy)',
          marginBottom: '16px',
        }}
      >
        {title}
      </h3>
      <div className="brand-marquee-wrap">
        <div className="brand-marquee-track">
          {brands.length > 0 ? (
            doubledBrands.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className="brand-slide-card"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  width={160}
                  height={56}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
            ))
          ) : (
            <div style={{ padding: '20px', color: 'var(--muted)' }}>
              Tidak ada brand untuk kategori ini.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
