import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { companyInfo, marketplaces } from '@/app/data'

const menu = [
  { href: '/#beranda', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang Kami' },
  { href: '/#layanan', label: 'Layanan' },
  { href: '/produk', label: 'Produk' },
  { href: '/brand', label: 'Brand' },
  { href: '/#kontak', label: 'Kontak' },
]

const categories = [
  'Alat Ukur',
  'Air Conditioner',
  'Pompa Air',
  'Water Heater',
  'Alat Safety (K3)',
  'Material Elektrikal',
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-main site-footer-main">
        <div className="site-footer-grid">
          <div>
            <Link href="/#beranda" className="site-footer-brand">
              <Image
                src="/logo/circle-logo-rizqyutama.png"
                width={44}
                height={44}
                alt=""
                loading="eager"
                className="site-footer-logo"
              />
              <span>
                <strong>{companyInfo.name}</strong>
                <small>Industrial Supply & Service</small>
              </span>
            </Link>
            <p className="site-footer-copy">
              MRO, alat safety, perkakas, alat ukur, AC, dan peralatan rumah tangga untuk kebutuhan industri, bisnis, dan rumah.
            </p>
            <p className="site-footer-nib">NIB 2509260027047</p>
          </div>

          <div>
            <h2 className="site-footer-title">Menu</h2>
            <ul className="site-footer-list">
              {menu.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="site-footer-link">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer-title">Kategori</h2>
            <ul className="site-footer-list">
              {categories.map((category) => (
                <li key={category}>
                  <Link href="/produk" className="site-footer-link">{category}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer-title">Kontak</h2>
            <ul className="site-footer-contact">
              <li><MapPin aria-hidden="true" /> Jakarta dan Bekasi</li>
              <li><Phone aria-hidden="true" /> <a href={`tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`}>{companyInfo.phone}</a></li>
              <li><Mail aria-hidden="true" /> <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></li>
              <li><Clock aria-hidden="true" /> {companyInfo.operationalHours}</li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
          <p className="site-footer-marketplaces">
            Toko online:
            {marketplaces.map((marketplace) => (
              <a key={marketplace.id} href={marketplace.url} target="_blank" rel="noopener noreferrer">
                {marketplace.name}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
