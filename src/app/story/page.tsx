'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function StoryPage() {
  useEffect(() => {
    const timeline = document.querySelector('.overflow-x-auto')
    if (timeline) {
      const handler = ((evt: WheelEvent) => {
        evt.preventDefault()
        timeline.scrollLeft += evt.deltaY
      }) as EventListener
      timeline.addEventListener('wheel', handler)
      return () => timeline.removeEventListener('wheel', handler)
    }
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden px-[5vw]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/60 to-surface z-10" />
          <img
            className="w-full h-full object-cover grayscale opacity-40"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoRP7z1rniu9oZHduGfyPj20nSqaiNc5J-0THjTSyrBn2KZwtwZGiiK4IEpBDHBi65EvMz85oUyVnmsYjwMSN7s5ohjJl3JHB5X5APj7dpcCIirMgAKVzaqeigyB3bxTIaLEp9IkUDfXTERnKn-PK0LbunsyrSlYyNWiOPJlIqnwxgPgYQ5vB0dJX-3JjTslijFs19zs41stnJCR3BNmKksyR33IfrkM_oZarpXtpdhWrns3nF_ebdKsHlVsZiHT2QzFHdWfQ7POk"
            alt="Makrana Quarry"
          />
        </div>
        <div className="relative z-20 text-center max-w-4xl">
          <span className="font-ui-small text-ui-small tracking-[0.4em] uppercase text-tertiary mb-6 block">
            Established 1980
          </span>
          <h1 className="font-display text-display leading-tight mb-8 text-glow">
            The Legacy of <br />
            Earthly Grandeur
          </h1>
          <p className="text-body-l text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Four decades of curating the finest stones from the heart of Makrana, bridging ancient masonry with
            contemporary luxury.
          </p>
          <div className="mt-12 flex justify-center gap-8">
            <div className="w-[1px] h-24 bg-gradient-to-b from-tertiary to-transparent" />
          </div>
        </div>
      </section>

      {/* Founder & Makrana Heritage */}
      <section className="py-[160px] px-[5vw] grid md:grid-cols-2 gap-24 items-center">
        <div className="order-2 md:order-1 relative">
          <div className="aspect-[4/5] overflow-hidden rounded-sm relative group">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzl5jbKagpU3hI6k8jpZ_F00Nc8Q4HNMUpsOMrdUJbXVUhxg2xMKaPvjXGjbFHlRVmBOY47KlirMBgweVZwb-DsbkqKEESVofxlRL-DGxARW2utedIUpnBOLdzqFsQ_s05p2usTPQhHqyPTuCdx5XnSzUIe91QpPOXFfzkMpPwGOqVgUdnkBCv9XV79aJdrXVnUEBzYC78NffNIUgW2r9fNUmGs58mZxPF2C5AJtz86qiVlk77bqjaydJXPX3ZfND7vkKlIY6CyOk"
              alt="Craftsmanship"
            />
            <div className="absolute inset-0 border-[20px] border-surface/50 pointer-events-none" />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-surface-container p-8 hidden md:block">
            <p className="font-data-bold text-data-bold text-tertiary">1980</p>
            <p className="font-ui-small text-ui-small uppercase tracking-widest mt-2">The Inception</p>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <h2 className="font-h2 text-h2 mb-10 leading-tight">
            Mohd Iliyas &amp; The <br />
            <span className="text-tertiary italic">Makrana Heritage</span>
          </h2>
          <div className="space-y-6 text-on-surface-variant text-body-m leading-relaxed">
            <p>
              The story of Aman Marble Industries began in 1980, envisioned by Mohd Iliyas. Born in the shadows of the
              world&rsquo;s oldest marble quarries, his journey was never just about trade&mdash;it was about the
              preservation of a legendary lineage.
            </p>
            <p>
              Makrana marble is more than stone; it is the substance of history. Used to construct the Taj Mahal and the
              Victoria Memorial, this rare marble is celebrated for its purity and longevity. Mohd Iliyas dedicated his
              life to sourcing the most exquisite blocks from these historic veins, ensuring that every piece sold carried
              the weight of royalty.
            </p>
            <div className="pt-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-tertiary" />
              <span className="font-ui-small text-ui-small uppercase tracking-widest text-on-surface">
                The custodian of craft
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-[160px] bg-surface-container-low relative overflow-hidden">
        <div className="px-[5vw] mb-20 text-center">
          <h3 className="font-h3 text-h3 mb-4">A Journey in Stone</h3>
          <div className="w-24 h-1 bg-tertiary mx-auto" />
        </div>
        <div className="relative px-[5vw] overflow-x-auto pb-12 scroll-hide">
          <div className="flex gap-12 md:gap-32 min-w-max">
            {[
              { year: '1980', title: 'Foundation', desc: 'Aman Marble Industries established by Mohd Iliyas in the heart of Rajasthan.' },
              { year: '1995', title: 'Quarry Expansion', desc: 'Acquisition of specialized mining rights in the core Makrana veins.' },
              { year: '2008', title: 'Global Reach', desc: 'Launch of Aman Enterprises, the dedicated export arm for international luxury projects.' },
              { year: '2015', title: 'Tech Integration', desc: 'Implementation of Italian diamond-gang saws for ultra-precision cutting.' },
              { year: '2024', title: 'Next Era', desc: 'Digital-first gallery experience launched for global architectural firms.' },
            ].map((m) => (
              <div key={m.year} className="w-64">
                <span className="font-data-bold text-h1 text-tertiary/20 block mb-4">{m.year}</span>
                <h4 className="font-h4 text-h4 mb-4">{m.title}</h4>
                <p className="text-on-surface-variant text-body-m">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Entities */}
      <section className="py-[160px] px-[5vw]">
        <div className="grid md:grid-cols-2 gap-px bg-outline-variant/20 rounded-sm overflow-hidden">
          <div className="bg-surface p-12 md:p-24 flex flex-col justify-center items-start border-b md:border-b-0 md:border-r border-outline-variant/10">
            <span className="font-ui-small text-ui-small text-tertiary tracking-[0.3em] uppercase mb-6">Parent Brand</span>
            <h2 className="font-h2 text-h2 mb-8">Aman Marble Industries</h2>
            <p className="text-on-surface-variant text-body-l leading-relaxed mb-10">
              The domestic pillar of our legacy. Focused on supplying the subcontinent with curated stone slabs,
              specializing in architectural monoliths and bespoke residential surfacing.
            </p>
            <Link href="/portfolio" className="group flex items-center gap-4 hover:text-tertiary transition-colors">
              <span className="font-ui-small text-ui-small uppercase tracking-widest">View Domestic Projects</span>
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="bg-surface p-12 md:p-24 flex flex-col justify-center items-start">
            <span className="font-ui-small text-ui-small text-tertiary tracking-[0.3em] uppercase mb-6">Export Arm</span>
            <h2 className="font-h2 text-h2 mb-8">Aman Enterprises</h2>
            <p className="text-on-surface-variant text-body-l leading-relaxed mb-10">
              Bridging Rajasthan to London, Dubai, and New York. Our export wing handles logistical precision and quality
              certification for the world&rsquo;s most demanding designers.
            </p>
            <Link href="/global-reach" className="group flex items-center gap-4 hover:text-tertiary transition-colors">
              <span className="font-ui-small text-ui-small uppercase tracking-widest">Global Logistics</span>
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">public</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[160px] px-[5vw] text-center relative">
        <div className="max-w-2xl mx-auto border border-outline-variant/20 p-16 md:p-24 relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-surface px-6">
            <span className="material-symbols-outlined text-4xl text-tertiary">architecture</span>
          </div>
          <h2 className="font-h2 text-h2 mb-8">Begin Your Legacy</h2>
          <p className="text-on-surface-variant text-body-m mb-12">
            Whether it&rsquo;s a private estate or a commercial landmark, the right stone makes the difference between a
            building and a monument.
          </p>
          <Link
            href="/inquiry"
            className="inline-block px-12 py-4 bg-tertiary text-on-tertiary font-ui-small uppercase tracking-widest hover:opacity-90 transition-colors duration-300"
          >
            Consult Our Curators
          </Link>
        </div>
      </section>
    </>
  )
}
