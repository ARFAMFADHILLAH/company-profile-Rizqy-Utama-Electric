import React from 'react'
import { marketplaces } from '@/app/data'

export function MarketplaceSection() {
  return (
    <div className="marketplace-links">
      {marketplaces.map((marketplace) => (
        <a
          key={marketplace.id}
          href={marketplace.url}
          target="_blank"
          rel="noopener noreferrer"
          className="marketplace-link"
        >
          {marketplace.name}
        </a>
      ))}
    </div>
  )
}
