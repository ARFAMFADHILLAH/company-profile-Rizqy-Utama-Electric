'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { companyInfo } from '@/app/data'

const navItems = [
  { href: '/#beranda', label: 'Beranda' },
  { href: '/#tentang', label: 'Tentang' },
  { href: '/#layanan', label: 'Layanan' },
  { href: '/produk', label: 'Produk' },
  { href: '/#proyek', label: 'Proyek' },
  { href: '/#kontak', label: 'Kontak' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <div className="container-main site-header-inner">
        <Link href="/#beranda" className="site-brand" aria-label={companyInfo.name} onClick={closeMenu}>
          <Image
            src="/logo/circle-logo-rizqyutama.png"
            width={46}
            height={46}
            alt=""
            className="site-brand-logo"
            priority
          />
          <span className="site-brand-text">
            <span className="site-brand-name">{companyInfo.name}</span>
            <span className="site-brand-tag">Electrical Contractor & Supplier</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <a href="/#minta-dihubungi" className="site-header-cta">Minta Penawaran</a>

        <button
          type="button"
          className="site-menu-button"
          aria-expanded={open}
          aria-controls="site-mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="site-mobile-menu" className="site-mobile-nav" aria-label="Navigasi mobile">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="site-mobile-link" onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <a href="/#minta-dihubungi" className="site-mobile-cta" onClick={closeMenu}>
            Minta Penawaran
          </a>
        </nav>
      )}
    </header>
  )
}
