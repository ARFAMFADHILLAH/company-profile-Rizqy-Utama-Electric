'use client'

import React from 'react'
import { Package, Activity, Wrench } from 'lucide-react'

const services = [
  {
    title: 'Produk untuk industri dan rumah',
    description: 'MRO, alat safety dan K3, perkakas, alat ukur, AC, serta peralatan rumah tangga.',
  },
  {
    title: 'Pembelian lewat marketplace',
    description: 'Toko resmi tersedia di Tokopedia, Shopee, TikTok Shop, dan Blibli.',
  },
  {
    title: 'Servis produk',
    description: 'Tanyakan jenis servis dan ketersediaan suku cadang untuk produk yang Anda pilih.',
  },
]

export function KeunggulanGrid() {
  return (
    <div className="grid-1-2-3">
      {services.map((item, idx) => (
        <div key={idx} className="service-card">
          <div className="service-icon" aria-hidden="true">
            {idx === 0 && <Package strokeWidth={1.5} />}
            {idx === 1 && <Activity strokeWidth={1.5} />}
            {idx === 2 && <Wrench strokeWidth={1.5} />}
          </div>
          <h3 className="service-title">{item.title}</h3>
          <p className="service-desc">{item.description}</p>
        </div>
      ))}
    </div>
  )
}