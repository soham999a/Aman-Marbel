'use client'

import { useState } from 'react'

const destinations = [
  { country: 'United States', shipments: '340+', region: 'North America' },
  { country: 'United Arab Emirates', shipments: '280+', region: 'Middle East' },
  { country: 'United Kingdom', shipments: '195+', region: 'Europe' },
  { country: 'Italy', shipments: '120+', region: 'Europe' },
  { country: 'Germany', shipments: '110+', region: 'Europe' },
  { country: 'France', shipments: '95+', region: 'Europe' },
  { country: 'Singapore', shipments: '85+', region: 'SE Asia' },
  { country: 'Malaysia', shipments: '70+', region: 'SE Asia' },
  { country: 'Australia', shipments: '65+', region: 'Oceania' },
  { country: 'Saudi Arabia', shipments: '60+', region: 'Middle East' },
  { country: 'Qatar', shipments: '55+', region: 'Middle East' },
  { country: 'Thailand', shipments: '45+', region: 'SE Asia' },
  { country: 'South Korea', shipments: '40+', region: 'East Asia' },
  { country: 'Japan', shipments: '35+', region: 'East Asia' },
  { country: 'Spain', shipments: '30+', region: 'Europe' },
  { country: 'Canada', shipments: '28+', region: 'North America' },
  { country: 'South Africa', shipments: '20+', region: 'Africa' },
  { country: 'Brazil', shipments: '15+', region: 'South America' },
]

export default function GlobalReachPage() {
  const [activeCountry, setActiveCountry] = useState<string | null>(null)

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-[5vw]">
        <div className="max-w-4xl">
          <p className="font-ui-small text-ui-small tracking-widest uppercase text-tertiary mb-6">
            Worldwide Presence
          </p>
          <h1 className="font-display text-h1 md:text-display mb-10 leading-none">
            Global Reach
          </h1>
          <p className="text-body-l text-on-surface-variant max-w-2xl">
            From the quarries of Rajasthan to construction sites across 18+ countries — Aman Marble travels the globe
            with uncompromised quality.
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-[5vw] mb-20">
        <div className="relative w-full h-[500px] bg-surface-container-highest/20 rounded-xl overflow-hidden border border-outline-variant/10">
          <div
            className="absolute inset-0 opacity-20 grayscale contrast-125 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/World_map_blank_without_borders.svg/1920px-World_map_blank_without_borders.svg.png')",
            }}
          />
          <div className="absolute bottom-12 left-12 flex gap-12">
            <div>
              <span className="font-display text-h3 text-white">18+</span>
              <p className="font-ui-small text-ui-small tracking-widest text-on-surface-variant uppercase">Countries</p>
            </div>
            <div>
              <span className="font-display text-h3 text-white">1.2M+</span>
              <p className="font-ui-small text-ui-small tracking-widest text-on-surface-variant uppercase">
                Sqft Exported
              </p>
            </div>
            <div>
              <span className="font-display text-h3 text-white">2500+</span>
              <p className="font-ui-small text-ui-small tracking-widest text-on-surface-variant uppercase">Shipments</p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="px-[5vw] mb-[160px]">
        <h2 className="font-h2 text-h2 mb-12">Export Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {destinations.map((d) => (
            <div
              key={d.country}
              className="bg-surface-container border border-outline-variant/10 p-8 hover:border-tertiary/40 transition-all cursor-pointer group"
              onMouseEnter={() => setActiveCountry(d.country)}
              onMouseLeave={() => setActiveCountry(null)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-h4 text-h4">{d.country}</h3>
                <span className="font-data-bold text-data-bold text-tertiary">{d.shipments}</span>
              </div>
              <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest">{d.region}</p>
              <div
                className={`h-px bg-tertiary mt-6 transition-all duration-500 ${
                  activeCountry === d.country ? 'w-full' : 'w-0'
                }`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Case Icons */}
      <section className="px-[5vw] py-[160px] bg-surface-container-low">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-h2 text-h2 mb-12">Iconic Projects Shipped</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: 'location_city', label: 'Dubai Marina Towers' },
              { icon: 'account_balance', label: 'London Heritage' },
              { icon: 'apartment', label: 'NYC Commercial' },
              { icon: 'villa', label: 'French Riviera Estates' },
            ].map((project) => (
              <div key={project.label} className="text-center group">
                <span className="material-symbols-outlined text-5xl text-tertiary mb-4 block group-hover:scale-110 transition-transform">
                  {project.icon}
                </span>
                <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest">
                  {project.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
