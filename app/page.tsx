'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Activity, Clock, Mail, MapPin, Package, Phone, Wind, Wrench } from 'lucide-react'
import { Header, Footer, ScrollReveal } from '@/components/ui'
import { companyInfo, services } from '@/app/data'
import { brandCategories } from '@/app/lib/brands'

const serviceIcons = { Activity, Package, Wind, Wrench }
const primaryBrands = brandCategories[0].brands

export default function HomePage() {
  const [formStatus, setFormStatus] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setFormStatus('Terima kasih. Permintaan Anda sudah tercatat di halaman ini.')
    form.reset()
  }

  return (
    <>
      <Header />
      <main>
        <section id="beranda" className="home-hero">
          <div className="container-main">
            <div className="home-hero-copy">
              <ScrollReveal delay={0.1} direction="up" distance={20}>
                <h1>Kebutuhan industri, alat ukur, dan perlengkapan listrik dari Jakarta dan Bekasi.</h1>
              </ScrollReveal>
              <ScrollReveal delay={0.2} direction="up" distance={20}>
                <p>
                  Kami menjual produk MRO, alat safety, perkakas, alat ukur, AC, dan peralatan rumah tangga, dengan layanan servis untuk produk yang tersedia.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3} direction="up" distance={20}>
                <a href="#minta-dihubungi" className="home-btn home-btn-accent">Minta Penawaran</a>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section id="layanan" className="home-section home-section-white">
          <div className="container-main">
            <div className="home-section-head">
              <div>
                <ScrollReveal delay={0.1} direction="up" distance={20}>
                  <span className="home-label">Layanan</span>
                </ScrollReveal>
                <ScrollReveal delay={0.2} direction="up" distance={20}>
                  <h2>Produk dan layanan yang tersedia.</h2>
                </ScrollReveal>
                <ScrollReveal delay={0.3} direction="up" distance={20}>
                  <p>
                    Kami membantu pemilihan produk untuk kebutuhan industri, bisnis, dan rumah, serta melayani servis produk.
                  </p>
                </ScrollReveal>
              </div>
            </div>

            <div className="home-service-grid">
              {services.map((service, index) => {
                const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Package
                const href = service.title === 'Servis Produk' ? '#minta-dihubungi' : '/produk'

                return (
                  <ScrollReveal key={service.title} delay={0.15 + index * 0.1} direction="up" distance={20}>
                    <article className="home-service-card">
                      <span className="home-service-icon">
                        <Icon aria-hidden="true" strokeWidth={1.6} />
                      </span>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <a href={href} className="home-text-link">{service.title === 'Servis Produk' ? 'Tanya servis' : 'Lihat produk'}</a>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        <section id="tentang" className="home-section home-section-white">
          <div className="container-main home-about-grid">
            <ScrollReveal delay={0.1} direction="right" distance={30}>
              <div className="home-about-copy">
                <span className="home-label">Tentang kami</span>
                <h2>Toko industrial supply untuk kebutuhan industri dan rumah.</h2>
                <p>
                  Rizqy Utama Electric adalah toko online industrial supply yang menyediakan kebutuhan industri, bisnis, dan rumah di Indonesia: produk MRO (maintenance, repair, and operation), alat keselamatan, perkakas tangan dan listrik, alat kebersihan, alat ukur dan analisa listrik, air conditioner, hingga peralatan rumah tangga.
                </p>
                <p>
                  Kami melayani penjualan produk dan servis, dengan bantuan pemilihan produk sesuai kebutuhan pelanggan.
                </p>
                <ul className="home-about-list">
                  <li>Produk MRO, alat safety, dan perkakas.</li>
                  <li>Alat ukur dan analisa listrik.</li>
                  <li>AC, pompa air, water heater, dan peralatan rumah tangga.</li>
                </ul>
                <a href="/tentang" className="home-text-link">Baca profil perusahaan</a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} direction="left" distance={30}>
              <div className="home-about-media">
                <Image
                  src="/logo/logo-rizqyutama-with-slogan.jpeg"
                  alt="Rizqy Utama Electric"
                  width={480}
                  height={360}
                  className="home-about-image"
                  priority
                />
                <div className="home-about-stamp">
                  <span>Sejak</span>
                  <strong>{companyInfo.founded}</strong>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>



        <section id="minta-dihubungi" className="home-section home-band-accent home-contact-band" style={{ display: 'none' }}>
          <div className="container-main home-contact-band-grid">
            <div className="home-contact-band-copy">

              <h2>Minta company profile atau tanyakan produk.</h2>
              <p>
                Kirim kebutuhan Anda lewat form. Tim kami akan menghubungi nomor WhatsApp yang dicantumkan.
              </p>
              <button type="button" className="home-btn home-btn-navy" disabled>
                Download Company Profile (PDF)
                <span className="home-placeholder">[GANTI: tautan PDF]</span>
              </button>
            </div>

            <div className="home-form-card">
              <h3>Minta dihubungi</h3>
              <p className="home-form-note">Form ini untuk demonstrasi — menampilkan konfirmasi di halaman saja, data tidak terkirim ke server.</p>
              <form className="home-form" onSubmit={handleSubmit}>
                <label>
                  <span>Nama</span>
                  <input name="nama" type="text" autoComplete="name" required />
                </label>
                <label>
                  <span>Nomor WhatsApp</span>
                  <input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" required />
                </label>
                <label>
                  <span>Kebutuhan</span>
                  <textarea name="kebutuhan" rows={3} required />
                </label>
                <button type="submit" className="home-btn home-btn-accent" style={{ color: '#fff' }}>Kirim permintaan</button>
                <p className="home-form-status" role="status" aria-live="polite">{formStatus}</p>
              </form>
            </div>
          </div>
        </section>

        <section id="brand" className="home-section home-section-white">
          <div className="container-main">
            <div className="home-section-head" style={{ display: 'block' }}>
              <ScrollReveal delay={0.1} direction="up" distance={20}>
                <span className="home-label">Brand Kami</span>
              </ScrollReveal>
              <ScrollReveal delay={0.2} direction="up" distance={20}>
                <h2 style={{ marginBottom: '16px' }}>Merek Terpercaya untuk Kebutuhan Anda</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.3} direction="up" distance={20}>
                <p style={{ maxWidth: '600px', margin: 0 }}>
                  Kami menghadirkan produk dari brand ternama dengan kualitas terjamin untuk kebutuhan elektrikal, pengukuran, pendingin, dan keselamatan kerja.
                </p>
              </ScrollReveal>
            </div>

            <div className="home-brand-grid" aria-label="Logo merek yang tersedia">
              {primaryBrands.map((brand, index) => (
                <ScrollReveal key={brand.name} delay={0.15 + index * 0.05} direction="up" distance={15} duration={0.4}>
                  <div className="home-brand-cell" style={{ background: '#fff', border: '1px solid var(--border)' }}>
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      width={120}
                      height={48}
                      loading="lazy"
                      className="home-brand-logo"
                    />
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal delay={0.6} direction="up" distance={20}>
              <a href="/brand" className="home-text-link">Lihat semua brand</a>
            </ScrollReveal>
          </div>
        </section>

<section id="kontak" className="home-section home-section-white">
          <div className="container-main home-contact-grid">
            <ScrollReveal delay={0.1} direction="up" distance={20}>
              <div>
                <span className="home-label">Kontak</span>
                <h2>Lokasi Jakarta dan Bekasi.</h2>
                <p>
                  Kirim kebutuhan Anda atau kunjungi lokasi kami untuk melihat produk yang tersedia.
                </p>
              </div>
            </ScrollReveal>

            <ul className="home-contact-list">
              <li><Phone aria-hidden="true" /><a href={`tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`}>{companyInfo.phone}</a></li>
              <li><Mail aria-hidden="true" /><a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></li>
              <li><Clock aria-hidden="true" /><span>{companyInfo.operationalHours}</span></li>
              <li><MapPin aria-hidden="true" /><span>Jakarta dan Bekasi</span></li>
            </ul>

            <a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-accent" style={{ color: '#fff' }}>
              Konsultasi via WhatsApp
            </a>

            <div className="home-workshop-list">
              {companyInfo.workshops.map((workshop) => (
                <article key={workshop.city} className="home-workshop-card">
                  <span className="home-workshop-label">Lokasi</span>
                  <h3>{workshop.city}</h3>
                  <p>{workshop.address}</p>
                  <a href={workshop.mapUrl} target="_blank" rel="noopener noreferrer" className="home-text-link">
                    Buka peta
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
