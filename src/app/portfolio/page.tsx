'use client'

import { useEffect } from 'react'
import ThreeBlockViewer from '@/components/ThreeBlockViewer'

export default function PortfolioPage() {
  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll('.card-container img')
      cards.forEach((img) => {
        const el = img as HTMLElement
        const speed = 0.05
        const rect = el.getBoundingClientRect()
        const visible = rect.top < window.innerHeight && rect.bottom > 0
        if (visible) {
          const shift = (rect.top - window.innerHeight / 2) * speed
          el.style.transform = `scale(1.1) translateY(${shift}px)`
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Hero */}
      <header className="pt-40 pb-20 px-[5vw]">
        <div className="max-w-4xl">
          <p className="font-ui-small text-ui-small tracking-widest uppercase text-tertiary mb-6">
            Curated Collections
          </p>
          <h1 className="font-display text-h1 md:text-display mb-10 leading-none">
            Stone Heritage, <br />
            <span className="text-tertiary">Modern Legacy.</span>
          </h1>
          <div className="flex flex-wrap gap-4 mt-12">
            <button className="bg-primary text-on-primary font-ui-small text-ui-small px-8 py-4 tracking-widest uppercase flex items-center gap-2 hover:opacity-90 transition-all">
              Bulk Inquiry{' '}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
            <button className="border border-outline text-on-surface font-ui-small text-ui-small px-8 py-4 tracking-widest uppercase flex items-center gap-2 hover:bg-surface-variant transition-all">
              Download PDF Brochure{' '}
              <span className="material-symbols-outlined text-sm">download</span>
            </button>
          </div>
        </div>
      </header>

      {/* Filters */}
      <section className="px-[5vw] mb-16 overflow-x-auto whitespace-nowrap">
        <div className="flex gap-8 border-b border-outline-variant/20 pb-4">
          {['All', 'White Marble', 'Green Marble', 'Slabs', 'Tiles', 'Handicrafts', 'Blocks'].map((f) => (
            <button
              key={f}
              className={`font-ui-small text-ui-small uppercase tracking-widest pb-4 transition-colors ${
                f === 'All'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Portfolio */}
      <main className="px-[5vw] mb-[160px]">
        <div className="masonry-grid">
          {/* 3D Block Viewer */}
          <div className="masonry-wide masonry-tall relative bg-surface-container overflow-hidden group border border-outline-variant/10">
            <ThreeBlockViewer className="absolute inset-0 w-full h-full" />
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-surface to-transparent z-10">
              <p className="font-ui-small text-ui-small text-tertiary mb-2 uppercase tracking-widest">
                Interactive 3D Preview
              </p>
              <h3 className="font-display text-h3 mb-4">The Monolith Series</h3>
              <p className="text-on-surface-variant max-w-md text-body-m">
                Interact with our raw blocks in real-time. Rotate and inspect the structural integrity before the first
                cut.
              </p>
            </div>
          </div>

          {/* White Makrana */}
          <div className="card-container relative bg-surface-container overflow-hidden group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrwAXx0NabBFhiBtP6FyViF1q_b9pcliYoudlDXBU2dd2_KpWCsvrWZ0fXF4x9M7YWYirBFe_52UQTA7UsyT3PLqxRH4N0hGSvmwBOuqRTkMZGeNKi9zEZmQvzOXM591kwxNs2oQWMsDDUUfdRGccfBT8OUQNX9Cv-3TDqdMsr_URCYQ88_yYAouRpe3EDlKzrPGs9BTaN704iVQi_gWq1W-LmAmyVhATBg23e440_n6-03mLTDeA9bTyvpnHOYRj3Jre8QNpvsuA"
              alt="White Makrana"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-6">
              <p className="font-data-bold text-data-bold mb-1">White Makrana</p>
              <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest">
                Origin: Rajasthan, India
              </p>
              <button className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 mt-4 font-ui-small text-ui-small bg-surface-bright/40 backdrop-blur-md px-4 py-2 uppercase tracking-widest border border-outline/30">
                View Slab Details
              </button>
            </div>
          </div>

          {/* Albeta */}
          <div className="card-container masonry-tall relative bg-surface-container overflow-hidden group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI8A8fSEJEKaooa5Pq7tEf4cKXVyGJxKSHaXFtyUod3xDVpEfEQRC0hhdcw5sqlNGDy_Q6txtHWXQJJgJXVbpZzDwPYdHsRgyt5fso_wAYvuQnnEkJGUc5Y2JI0ZnNqb9hCpaN-BqT4KsqpYGou3PE0Fr66hnvy4TAk7_5-o4IdMnoYaZQ_UAIEu1Rmz4tgDwvsgf2qOAu6Bl6QTcurvgWdzo5EJzBkD0WMIC0aQESVA4c60Pe44iIxGkN7nSMaEBawVFLvZyiAnM"
              alt="Albeta Marble"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-6">
              <p className="font-data-bold text-data-bold mb-1">Albeta Premium</p>
              <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest">
                Type: Calcite
              </p>
              <button className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 mt-4 font-ui-small text-ui-small bg-surface-bright/40 backdrop-blur-md px-4 py-2 uppercase tracking-widest border border-outline/30">
                View Slab Details
              </button>
            </div>
          </div>

          {/* Kota Stone */}
          <div className="card-container relative bg-surface-container overflow-hidden group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAahuvH8PWIjAeeOZA1ncn4QT_w9EEYQZJfMw_BQ_mi95mu48gt6Dj9m-vIDAkheiXi1rYM8u8D2PHYMqL2JPfff8McyHe-rbMJMc1P-lwXNZcNLQj8XvcqyY36jbH_prnE1DniRHa-42M-P3NLVajuK50wYMY3nQ-Bsk5lcFDm_x-D7nojN_n_IbNijk4QCZDBPnE6zBPNv5175pYaOmJIgYdZNbg4T-FBURTrUNUtduUROBfkW2cZsc3ed63VbXs326MYxd1UOxE"
              alt="Kota Stone"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-6">
              <p className="font-data-bold text-data-bold mb-1">Kota Azure</p>
              <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest">
                Series: Industrial
              </p>
              <button className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 mt-4 font-ui-small text-ui-small bg-surface-bright/40 backdrop-blur-md px-4 py-2 uppercase tracking-widest border border-outline/30">
                View Slab Details
              </button>
            </div>
          </div>

          {/* Forest Green */}
          <div className="card-container masonry-wide relative bg-surface-container overflow-hidden group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9tZt5hetqw7xEckMR-oW1V6pcYy3aTlJIYe_C0_SY-SWOc9BnuTNAz-68hAujIyJ9ci0f53CNBgTTfDXHzwUeOU750zgyvCGph3qZAcr5WavNbkfiJhjfs8PEeGItPZmPj66HAfo-DYVxMMe0IlePvYzGe9kA-3YpjgF0yo-HNBhtEtvqRVP6wme7nSeiHzC9Cm2O8vgarbb3XNiStKTE1cj7Lk4U6DD5lWaZD6EqWVXf5q8iz7LOqs4cLJuAWku3AgfpxMrM6lw"
              alt="Forest Green Marble"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-8">
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-data-bold text-data-bold mb-1 text-tertiary">Forest Green Supreme</p>
                  <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest">
                    Exotic Collection
                  </p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 font-ui-small text-ui-small bg-tertiary text-on-tertiary px-6 py-3 uppercase tracking-widest">
                  Reserve Lot
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
