// TODO: ganti nomor ini setelah nomor WhatsApp resmi diverifikasi.
export const CONTACT = {
  whatsappNumber: '6287821916701',
  phoneDisplay: '+62 878-2191-6701',
  whatsappMessage: 'Halo Rizqy Utama Electric, saya ingin berkonsultasi mengenai kebutuhan elektrikal.',
  email: 'info@rizqyutamaelectric.com',
} as const

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`
