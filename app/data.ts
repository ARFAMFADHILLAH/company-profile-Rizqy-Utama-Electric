'Id: package name verified'
import { CONTACT, WHATSAPP_URL } from '@/lib/contact'

export const companyInfo = {
  name: 'Rizqy Utama Electric',
  tagline: 'Industrial supply, alat ukur, dan perlengkapan listrik.',
  phone: CONTACT.phoneDisplay,
  whatsappUrl: WHATSAPP_URL,
  email: CONTACT.email,
  founded: '2019',
  workshops: [
    {
      city: 'Jakarta',
      address: 'Jl. Glodok Jaya No. 3, RT.1/RW.6, Mangga Besar, Kota Jakarta Barat, DKI Jakarta 11180',
      mapUrl: 'https://maps.google.com/?q=Jl.+Glodok+Jaya+No.3+Jakarta+Barat'
    },
    {
      city: 'Bekasi',
      address: 'Jl. Parpostel No.111, RT.001/RW.001, Jatiasih, Kota Bekasi, Jawa Barat 17425',
      mapUrl: 'https://maps.google.com/?q=Jl.+Parpostel+No.111+Jatiasih+Bekasi'
    }
  ],
  operationalHours: 'Senin - Sabtu: 09.00 - 17.00 WIB'
}

export const services = [
  {
    title: 'Pengadaan Produk Industri',
    description: 'Produk MRO, alat safety dan K3, perkakas tangan dan listrik, serta alat kebersihan untuk kebutuhan operasional.',
    icon: 'Package'
  },
  {
    title: 'Alat Ukur & Analisa Listrik',
    description: 'Multimeter, clamp meter, insulation tester, earth tester, dan alat ukur presisi untuk pengecekan kelistrikan.',
    icon: 'Activity'
  },
  {
    title: 'AC & Peralatan Rumah Tangga',
    description: 'AC, pompa air, water heater, dan peralatan rumah tangga dari merek yang tersedia.',
    icon: 'Wind'
  },
  {
    title: 'Servis Produk',
    description: 'Layanan servis untuk produk yang tersedia. Hubungi kami untuk memeriksa jenis servis dan ketersediaan suku cadang.',
    icon: 'Wrench'
  }
]

export const categories = [
  {
    slug: 'ac',
    title: 'Air Conditioner',
    description: 'AC Split, Cassette, Standing Floor, dan VRV untuk kebutuhan rumah, kantor, dan industri.',
    icon: 'Wind',
    image: '/images/produk/ac.jpg'
  },
  {
    slug: 'alat-ukur',
    title: 'Alat Ukur',
    description: 'Multimeter, Clamp Meter, Insulation Tester, Earth Tester, dan alat ukur presisi tinggi lainnya.',
    icon: 'Activity',
    image: '/images/produk/alat-ukur.jpg'
  },
  {
    slug: 'pompa',
    title: 'Pompa Air',
    description: 'Water pump, booster pump, submersible pump untuk kebutuhan rumah tangga hingga pabrik skala besar.',
    icon: 'Droplet',
    image: '/images/produk/pompa.jpg'
  },
  {
    slug: 'water-heater',
    title: 'Water Heater',
    description: 'Pemanas air elektrik, solar water heater, dan gas water heater berkualitas aman & tahan lama.',
    icon: 'Flame',
    image: '/images/produk/water-heater.jpg'
  },
  {
    slug: 'safety',
    title: 'Alat Safety (K3)',
    description: 'Safety helmet, safety shoes, kacamata pelindung, body harness, sarung tangan isolasi, dan rompi keselamatan.',
    icon: 'ShieldAlert',
    image: '/images/produk/safety.jpg'
  },
  {
    slug: 'material-elektrikal',
    title: 'Material Elektrikal',
    description: 'Kabel (NYM, NYY, NYYHY), MCB, MCCB, contactor, trafo, box panel, dan aksesoris kelistrikan.',
    icon: 'Layers',
    image: '/images/produk/material-elektrikal.jpg'
  }
]

export const measuringBrands = [
  { name: 'Sanwa', logo: '/brands/sanwa.webp' },
  { name: 'Hioki', logo: '/brands/hioki.webp' },
  { name: 'SEW', logo: '/brands/sew.webp' },
  { name: 'Lutron', logo: '/brands/lutron.webp' },
  { name: 'Hozan', logo: '/brands/hozan.webp' },
  { name: 'Goot', logo: '/brands/goot.webp' },
  { name: 'Appa', logo: '/brands/appa.webp' },
  { name: 'Sanfix', logo: '/brands/sanfix.webp' },
  { name: 'Owon', logo: '/brands/owon.webp' }
]

export const acBrands = [
  'Daikin', 'Panasonic', 'Mitsubishi Electric', 'Sharp', 'LG', 'Gree'
]

export const pumpBrands = [
  'Grundfos', 'Shimizu', 'Panasonic', 'Sanyo', 'Ebara', 'Torishima'
]

export const safetyBrands = [
  '3M', 'Krisbow', "King's", 'Cheetah', 'Dräger', 'Honeywell'
]

export const electricalBrands = [
  'Schneider Electric', 'ABB', 'Siemens', 'Legrand', 'Mitsubishi Electric', 'Panasonic'
]

// Category config for the product catalogue.
export const categoryConfig = [
  {
    title: 'Alat Ukur',
    icon: 'Activity',
    desc: 'Multimeter, clamp meter, thermometer infrared, pressure gauge, flowmeter, level meter',
    image: '/images/produk/alat-ukur.jpg'
  },
  {
    title: 'Air Conditioner',
    icon: 'Wind',
    desc: 'AC split, AC cassette, AC standing floor, VRF, inverter, spare part & freon',
    image: '/images/produk/ac.jpg'
  },
  {
    title: 'Pompa Air',
    icon: 'Droplet',
    desc: 'Pompa celup, jet pump, booster, transfer pump, submersible, pompa industri',
    image: '/images/produk/pompa.jpg'
  },
  {
    title: 'Water Heater',
    icon: 'Flame',
    desc: 'Pemanas air elektrik, solar water heater, gas water heater',
    image: '/images/produk/water-heater.jpg'
  },
  {
    title: 'Alat Safety (K3)',
    icon: 'ShieldAlert',
    desc: 'Helm, sepatu safety, sarung tangan, safety harness, APAR, masker & kacamata',
    image: '/images/produk/safety.jpg'
  },
  {
    title: 'Material Elektrikal',
    icon: 'Layers',
    desc: 'Kabel (NYM, NYY, NYYHY), MCB, MCCB, contactor, trafo, box panel, aksesoris',
    image: '/images/produk/material-elektrikal.jpg'
  }
]

// Specs data structure - TODO: isi data asli dari katalog/teknis
export type SpecRow = { parameter: string; value: string; unit?: string }
export type ProductSpec = { category: string; rows: SpecRow[] }

export const productSpecs: ProductSpec[] = [
  { category: 'Alat Ukur', rows: [
    { parameter: 'Range', value: '', unit: 'V/A/Ω' },
    { parameter: 'Akurasi', value: '', unit: '±%' },
    { parameter: 'Resolusi', value: '' },
    { parameter: 'Sertifikat Kalibrasi', value: '' },
  ]},
  { category: 'Air Conditioner', rows: [
    { parameter: 'Kapasitas', value: '', unit: 'BTU/PK' },
    { parameter: 'Daya', value: '', unit: 'Watt' },
    { parameter: 'Refrigeran', value: '' },
    { parameter: 'Garansi', value: '' },
  ]},
  { category: 'Pompa Air', rows: [
    { parameter: 'Daya', value: '', unit: 'HP/kW' },
    { parameter: 'Head Max', value: '', unit: 'm' },
    { parameter: 'Debit', value: '', unit: 'L/min' },
    { parameter: 'Tegangan', value: '', unit: 'V' },
  ]},
  { category: 'Water Heater', rows: [
    { parameter: 'Kapasitas', value: '', unit: 'Liter' },
    { parameter: 'Daya', value: '', unit: 'Watt' },
    { parameter: 'Tipe', value: '' },
    { parameter: 'Standar', value: '' },
  ]},
  { category: 'Alat Safety', rows: [
    { parameter: 'Standar', value: '', unit: 'SNI/EN/ANSI' },
    { parameter: 'Ukuran', value: '' },
    { parameter: 'Material', value: '' },
    { parameter: 'Level Proteksi', value: '' },
  ]},
  { category: 'Material Elektrikal', rows: [
    { parameter: 'Tegangan', value: '', unit: 'V' },
    { parameter: 'Arus', value: '', unit: 'A' },
    { parameter: 'Standar', value: '' },
    { parameter: 'Sertifikasi', value: '' },
  ]},
]

// Industries served
export const industries = [
  'Konstruksi & Properti',
  'Manufaktur',
  'Migas & Pertambangan',
  'Gedung & Perhotelan',
  'Pertanian & Perikanan',
]

// Marketplace config
export const marketplaces = [
  { id: 'tokopedia', name: 'Tokopedia', url: 'https://www.tokopedia.com/rizqyutamaelectric' },
  { id: 'shopee', name: 'Shopee', url: 'https://shopee.co.id/rizqyutamaelectric' },
  { id: 'tiktokshop', name: 'TikTok Shop', url: 'https://www.tiktok.com/@rizqyutamaelectric' },
  { id: 'blibli', name: 'Blibli', url: 'https://www.blibli.com/merchant/rizqyutamaelectric' },
]