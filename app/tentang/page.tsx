'use client'

import React from 'react'
import Image from 'next/image'
import { Award, BadgeCheck, Heart, Store, Target, Wrench } from 'lucide-react'
import { companyInfo } from '@/app/data'
import {
  SectionTitle,
  Header,
  Footer,
  FloatingWhatsApp,
  KeunggulanGrid,
  ScrollReveal,
} from '@/components/ui'

export default function TentangPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Tentang */}
      <section id="tentang-hero" style={{
        background: 'var(--white)',
        paddingTop: '160px',
        paddingBottom: '96px',
      }}>
        <div className="container-main">
          <div style={{ maxWidth: '800px' }}>
            <ScrollReveal delay={0.1} direction="up" distance={20}>
              <span className="inline-flex items-center gap-2 bg-orange-50 text-orange-text px-3 py-1 rounded-pill text-sm font-semibold" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', marginBottom: '16px' }}>
                <BadgeCheck className="w-4 h-4" />
                Tentang Kami
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.2} direction="up" distance={20}>
              <h1 style={{
                fontFamily: 'var(--font-inter), system-ui, sans-serif',
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                color: 'var(--navy)',
                marginBottom: '24px',
              }}>
                Toko industrial supply sejak 2019
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.3} direction="up" distance={20}>
              <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, color: 'var(--body)', maxWidth: '600px', marginBottom: '32px' }}>
                Berdiri sejak September 2019, <strong style={{ color: 'var(--navy)' }}>{companyInfo.name}</strong> menjual produk MRO, alat safety, perkakas, alat ukur, AC, dan peralatan rumah tangga untuk pelanggan di Jakarta, Bekasi, dan seluruh Indonesia.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Profil Perusahaan */}
      <section className="section-py" style={{ background: 'var(--white)' }}>
        <div className="container-main">
          <ScrollReveal delay={0.1} direction="up" distance={20}>
            <SectionTitle
              eyebrow="PROFIL PERUSAHAAN"
              title="Produk industri dan alat listrik dalam satu toko"
              subtitle="Kami menyediakan produk untuk kebutuhan operasional dan perawatan, serta layanan servis untuk produk yang tersedia."
            />
          </ScrollReveal>
          <div className="grid-1-2" style={{ marginTop: '48px', gap: '48px' }}>
            <ScrollReveal delay={0.2} direction="right" distance={30}>
              <div>
                <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--body)', marginBottom: '16px' }}>
                  Kami menyediakan produk MRO, alat keselamatan dan K3, perkakas tangan dan listrik, alat kebersihan, alat ukur dan analisa listrik, AC, pompa air, water heater, hingga peralatan rumah tangga.
                </p>
                <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--body)', marginBottom: '24px' }}>
                  Pelanggan dapat membeli melalui marketplace resmi atau menghubungi tim kami untuk penawaran. Kami juga melayani servis produk sesuai jenis dan ketersediaan suku cadang.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3} direction="left" distance={30}>
              <Image
                src="/logo/logo-rizqyutama-with-slogan.jpeg"
                alt="Rizqy Utama Electric"
                width={480}
                height={360}
                className="home-about-image"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Sejarah & Legalitas */}
      <section className="section-py" style={{ background: 'var(--white)' }}>
        <div className="container-main">
          <SectionTitle
            eyebrow="SEJARAH & LEGALITAS"
            title="Perjalanan Kami Sejak 2019"
            subtitle="Berkembang dari toko alat ukur menjadi penyedia produk industri dan rumah tangga."
          />
          <div className="grid-1-2 tentang-block">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { year: '2019', title: 'Pendirian Perusahaan', desc: 'Rizqy Utama Electric didirikan di Jakarta dengan fokus pada suplai alat ukur listrik.' },
                { year: '2020', title: 'Ekspansi Produk', desc: 'Menambah kategori AC, pompa air, water heater, alat safety, dan material elektrikal.' },
                { year: '2021', title: 'Distributor Alat Ukur', desc: 'Menjadi distributor 9 brand alat ukur: Sanwa, Hioki, SEW, Lutron, Hozan, Goot, Appa, Sanfix, dan Owon.' },
                { year: '2022', title: 'Lokasi Bekasi', desc: 'Membuka lokasi kedua di Bekasi untuk melayani area Jabodetabek timur.' },
                { year: '2023-2024', title: 'Ekspansi Marketplace & Brand', desc: 'Hadir di Tokopedia, Shopee, TikTok Shop, dan Blibli. Menambah brand untuk kategori AC, pompa, safety, dan elektrikal.' },
              ].map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-year-col">
                    <div className="timeline-year">{item.year}</div>
                    <div className="timeline-line" />
                  </div>
                  <div style={{ flex: 1, paddingTop: '2px', minWidth: 0 }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '4px' }}>{item.title}</h4>
                    <p style={{ color: 'var(--body)', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: BadgeCheck, title: 'NIB & SIUP Terdaftar Resmi', desc: <>NIB: <strong style={{ color: 'var(--navy)', fontWeight: 'bold' }}>2509260027047</strong>. Terdaftar resmi di Kementerian Hukum & HAM serta Kementerian Perindustrian.</> },
                { icon: Store, title: 'Toko di Marketplace', desc: 'Toko resmi tersedia di Tokopedia, Shopee, TikTok Shop, dan Blibli.' },
                { icon: Wrench, title: 'Layanan Servis Produk', desc: 'Tanyakan jenis servis dan ketersediaan suku cadang untuk produk yang Anda pilih.' },
                { icon: Award, title: 'Informasi Garansi', desc: 'Masa dan ketentuan garansi mengikuti kebijakan masing-masing merek.' },
              ].map((item, idx) => (
                <div key={idx} className="info-card">
                  <item.icon className="w-5 h-5 text-navy flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '4px' }}>{item.title}</h4>
                    <p className="info-card-desc" style={{ lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="section-py" style={{ background: 'var(--white)' }}>
        <div className="container-main">
          <SectionTitle
            eyebrow="VISI & MISI"
            title="Kompas Arah Perusahaan"
            subtitle="Prinsip yang memandu setiap keputusan dan tindakan kami sehari-hari."
          />
          <div className="grid-1-2" style={{ marginTop: '48px', gap: '48px' }}>
            <div style={{ padding: '32px', background: 'var(--navy)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Target className="w-6 h-6" style={{ color: '#fff' }} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>Visi</h3>
              </div>
              <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.9)' }}>
                Menjadi toko industrial supply yang mudah diakses untuk kebutuhan industri, bisnis, dan rumah di Indonesia.
              </p>
            </div>
            <div style={{ padding: '32px', background: 'var(--navy)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Heart className="w-6 h-6" style={{ color: '#fff' }} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>Misi</h3>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px', listStyleType: 'disc' }}>
                {[
                  'Menyediakan produk industri, alat ukur, safety, dan peralatan rumah tangga dari merek yang tersedia.',
                  'Membantu pelanggan memilih produk sesuai kebutuhan dan penggunaan.',
                  'Memberikan informasi produk, garansi, dan layanan servis yang jelas.',
                  'Membangun kemitraan jangka panjang berbasis kepercayaan dan transparansi.',
                ].map((item, idx) => (
                  <li key={idx} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan (Mengapa Rizqy Utama) */}
      <section id="keunggulan" className="section-py" style={{ background: 'var(--white)' }}>
        <div className="container-main">
          <SectionTitle
            eyebrow="KEUNGGULAN"
            title="Mengapa Memilih Rizqy Utama Electric?"
            subtitle="Produk untuk kebutuhan industri dan rumah, dengan informasi garansi dan layanan servis yang jelas."
          />
          <div style={{ marginTop: '32px' }}>
            <KeunggulanGrid />
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}