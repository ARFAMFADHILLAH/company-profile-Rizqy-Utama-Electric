'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Cpu, Package, Wrench, Zap, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Header, Footer } from '@/components/ui'
import { companyInfo, services } from '@/app/data'
import { brandCategories } from '@/app/lib/brands'

const serviceIcons = { Cpu, Zap, Wrench, Package }
const primaryBrands = brandCategories[0].brands
const marqueeBrands = [...primaryBrands, ...primaryBrands]

const projects = [1, 2, 3]

const workSteps = [
  {
    title: 'Konsultasi dan survei',
    description: 'Kami memeriksa kebutuhan daya, kondisi lokasi, dan batasan pekerjaan sebelum menyusun penawaran.',
  },
  {
    title: 'Desain dan BOQ',
    description: 'SLD, layout panel, dan bill of quantity disiapkan sebagai dasar perakitan dan instalasi.',
  },
  {
    title: 'Perakitan dan instalasi',
    description: 'Panel dirakit di workshop, lalu instalasi dikerjakan di lokasi sesuai gambar kerja.',
  },
  {
    title: 'Uji dan commissioning',
    description: 'Pengujian fungsi, pengukuran, dan commissioning dilakukan sebelum sistem diserahkan.',
  },
  {
    title: 'Serah terima dan as-built',
    description: 'Dokumen as-built, panduan operasi, dan catatan pekerjaan diserahkan ke pengguna.',
  },
]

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
          <div className="container-main home-hero-grid">
            <div className="home-hero-copy">
              <span className="home-label home-label-light">Kontraktor elektrikal</span>
              <h1>Panel listrik, instalasi, dan perlengkapan industri dari workshop Jakarta dan Bekasi.</h1>
              <p>
                Kami merakit panel, memasang instalasi, dan menyediakan alat listrik untuk proyek industri dan komersial.
              </p>
              <a href="#minta-dihubungi" className="home-btn home-btn-accent">Minta Penawaran Panel</a>
            </div>
            <div className="home-hero-media">
              <div className="home-image-placeholder home-image-placeholder-dark">
                <span>Foto workshop</span>
                <strong>[GANTI: foto workshop asli]</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="home-section home-section-white">
          <div className="container-main">
            <div className="home-section-head">
              <div>
                <span className="home-label">Layanan</span>
                <h2>Pekerjaan yang dikerjakan dari workshop.</h2>
              </div>
              <p>
                Mulai dari perakitan panel sampai pengadaan alat listrik. Setiap pekerjaan mengikuti gambar kerja dan kebutuhan lokasi.
              </p>
            </div>

            <div className="home-service-grid">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Zap
                const href = service.title === 'Supplier Alat Listrik' ? '/produk' : '#minta-dihubungi'

                return (
                  <article key={service.title} className="home-service-card">
                    <span className="home-service-icon">
                      <Icon aria-hidden="true" strokeWidth={1.6} />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href={href} className="home-text-link">Lihat detail</a>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="tentang" className="home-section home-section-pale">
          <div className="container-main home-about-grid">
            <div className="home-about-copy">
              <span className="home-label">Tentang kami</span>
              <h2>Workshop panel dan tim teknis di Jakarta dan Bekasi.</h2>
              <p>
                Rizqy Utama Electric bekerja pada perakitan panel, instalasi listrik, dan pengadaan perlengkapan elektrikal untuk proyek industri dan komersial.
              </p>
              <ul className="home-about-list">
                <li>Perakitan panel sesuai gambar kerja dan BOQ.</li>
                <li>Instalasi dan commissioning di lokasi proyek.</li>
                <li>Pengadaan alat ukur, material, dan alat safety.</li>
              </ul>
              <a href="/tentang" className="home-text-link">Baca profil perusahaan</a>
            </div>

            <div className="home-about-media">
              <div className="home-image-placeholder">
                <span>Foto workshop</span>
                <strong>[GANTI: foto workshop asli]</strong>
              </div>
              <div className="home-about-stamp">
                <span>Sejak</span>
                <strong>{companyInfo.founded}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="home-band-accent">
          <div className="container-main home-band-inner">
            <p>Punya gambar kerja atau daftar kebutuhan? Kirim ke tim kami untuk dihitung.</p>
            <a href="#minta-dihubungi" className="home-btn home-btn-navy">Minta Penawaran</a>
          </div>
        </section>

        <section id="proyek" className="home-section home-section-white">
          <div className="container-main">
            <div className="home-section-head">
              <div>
                <span className="home-label">Proyek</span>
                <h2>Proyek terbaru.</h2>
              </div>
              <p>
                Data proyek ditampilkan setelah foto, lingkup pekerjaan, dan izin publikasi diverifikasi.
              </p>
            </div>

            <div className="home-project-grid">
              {projects.map((project) => (
                <article key={project} className="home-project-card">
                  <div className="home-project-media">
                    <span>[GANTI: foto proyek {project}]</span>
                  </div>
                  <div className="home-project-body">
                    <span className="home-project-category">[GANTI: kategori proyek]</span>
                    <h3>[GANTI: judul proyek]</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-section-pale">
          <div className="container-main home-process-grid">
            <div className="home-process-intro">
              <span className="home-label">Alur kerja</span>
              <h2>Lima tahap sebelum sistem diserahkan.</h2>
              <p>
                Urutan kerja dibuat tetap agar gambar, material, dan hasil uji dapat diperiksa kembali.
              </p>
              <a href="#minta-dihubungi" className="home-text-link">Mulai dari gambar kerja</a>
            </div>

            <ol className="home-steps">
              {workSteps.map((step, index) => (
                <li key={step.title} className="home-step">
                  <span className="home-step-number">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="minta-dihubungi" className="home-section home-band-accent home-contact-band">
          <div className="container-main home-contact-band-grid">
            <div className="home-contact-band-copy">
              <span className="home-label home-label-dark">Company profile</span>
              <h2>Minta company profile atau jadwalkan survei.</h2>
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
              <p className="home-form-note">Form ini menampilkan konfirmasi di halaman. Pengiriman data belum aktif.</p>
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
                <button type="submit" className="home-btn home-btn-accent">Kirim permintaan</button>
                <p className="home-form-status" role="status" aria-live="polite">{formStatus}</p>
              </form>
            </div>
          </div>
        </section>

        <section id="brand" className="home-section home-section-navy">
          <div className="container-main">
            <div className="home-section-head home-section-head-light">
              <div>
                <span className="home-label home-label-light">Brand Kami</span>
                <h2>Merek Terpercaya untuk Kebutuhan Anda</h2>
              </div>
              <p>
                Kami menghadirkan produk dari brand ternama dengan kualitas terjamin untuk kebutuhan elektrikal, pengukuran, pendingin, dan keselamatan kerja.
              </p>
            </div>

            <div className="home-brand-marquee" aria-label="Logo merek yang tersedia">
              <div className="home-brand-track">
                {marqueeBrands.map((brand, index) => (
                  <div key={`${brand.name}-${index}`} className="home-brand-cell">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      width={120}
                      height={48}
                      loading="eager"
                      className="home-brand-logo"
                    />
                  </div>
                ))}
              </div>
            </div>

            <ul className="home-category-list">
              {brandCategories.map((category) => (
                <li key={category.id}>
                  <a href="/produk">{category.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="kontak" className="home-section home-section-white">
          <div className="container-main home-contact-grid">
            <div>
              <span className="home-label">Kontak</span>
              <h2>Workshop Jakarta dan Bekasi.</h2>
              <p>
                Kirim kebutuhan Anda atau kunjungi workshop untuk melihat contoh panel dan material yang tersedia.
              </p>

              <ul className="home-contact-list">
                <li><Phone aria-hidden="true" /><a href={`tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`}>{companyInfo.phone}</a></li>
                <li><Mail aria-hidden="true" /><a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></li>
                <li><Clock aria-hidden="true" /><span>{companyInfo.operationalHours}</span></li>
                <li><MapPin aria-hidden="true" /><span>Jakarta dan Bekasi</span></li>
              </ul>

              <a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-btn home-btn-navy">
                Konsultasi via WhatsApp
              </a>
            </div>

            <div className="home-workshop-list">
              {companyInfo.workshops.map((workshop) => (
                <article key={workshop.city} className="home-workshop-card">
                  <span className="home-workshop-label">Workshop</span>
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
