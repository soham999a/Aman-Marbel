'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import MarbleShader from '@/components/MarbleShader'

function useRevealOnScroll() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal-on-scroll')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function HomePage() {
  useRevealOnScroll()

  return (
    <>
      {/* Hero Section */}
      <header className="relative h-screen w-full flex items-center overflow-hidden">
        <MarbleShader className="absolute inset-0 w-full h-full opacity-40" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2dSzU_gs2P7rZF8aOUB7Ys199gj46KF4Om_HDpb0OKNh8x9WvSE8wTrA02hdhAuJDFRreV9CNhhBCEBuBxmu3nSLM2qCuJ2e0mga2F9wQaktvL2xSZiPnuNTwAwZHG314Hmv-CnsZmlNr_XGkdUarxZM3JlXgz0ctZfxTug71we8UBLPzNDWCUunoRBGay4uHwC1ZYBVeofZtZSDLpfWPaesjarEdOIOJYK2wbS7-8-x8Cq0TqwqtvoF5wMlqOt8FIzYxFji5DOs')",
          }}
        >
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 px-[5vw] max-w-5xl">
          <div className="overflow-hidden mb-4">
            <span className="font-ui-small text-ui-small tracking-[0.3em] uppercase text-tertiary block reveal-on-scroll">
              Est. 1980 | Rajasthan, India
            </span>
          </div>
          <h1
            className="font-display text-display text-white mb-8 reveal-on-scroll"
            style={{ transitionDelay: '100ms' }}
          >
            From the Earth of Makrana –<br />
            to the World&rsquo;s Finest Architecture.
          </h1>
          <p
            className="text-body-l text-on-surface-variant mb-12 max-w-2xl reveal-on-scroll"
            style={{ transitionDelay: '200ms' }}
          >
            India&rsquo;s most trusted marble exporter since 1980. FIEO registered, supplying globally recognized
            quality from the heart of the legendary white stone quarries.
          </p>
          <div
            className="flex flex-wrap gap-6 reveal-on-scroll"
            style={{ transitionDelay: '300ms' }}
          >
            <Link
              href="/portfolio"
              className="px-10 py-5 bg-tertiary text-on-tertiary font-ui-small text-ui-small tracking-widest uppercase hover:bg-tertiary/90 transition-all"
            >
              Explore Marble
            </Link>
            <Link
              href="/inquiry"
              className="px-10 py-5 border border-outline text-white font-ui-small text-ui-small tracking-widest uppercase hover:bg-white/5 transition-all"
            >
              Request Quote
            </Link>
          </div>
        </div>
        <div className="absolute bottom-12 left-[5vw] flex items-center gap-4 text-ui-small font-ui-small text-on-surface-variant/50 uppercase tracking-[0.2em] reveal-on-scroll">
          <span>Scroll for Heritage</span>
          <div className="w-px h-12 bg-outline-variant/30 mt-4" />
        </div>
      </header>

      {/* Trust Strip */}
      <section className="bg-surface-container-low py-12 border-y border-outline-variant/10">
        <div className="px-[5vw] flex flex-wrap justify-between items-center gap-12 opacity-60">
          <img
            alt="FIEO Logo"
            className="h-14 hallmark-badge"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4HGVUBGLINNVLhExui_ZBi5oFiMndoe8qGGEZ3JcPoDQn5Jc6zf7ctY7Mj7K41-ttBURQ7UWQzGYUSLmKYzEhwp2OOye4fArzyoT9y73ptFFRDhZGxMpnCUKOD57tBSdgbw4rgxM6fMKHG-F2Rre8viYXchwQqSdYYWd3BOxx53qj3RT43i74sGh6_KYjlmlIbcMdgzjpOAXu_Q668RjepCzzkt8rUYEHBXfDWFXOVtcY7ipiNKL6gk1b7EJgUEURbOUqf6tGQ6Q"
          />
          <div className="flex flex-col items-center gap-1 grayscale brightness-150">
            <span className="font-data-bold text-[24px]">GST</span>
            <span className="text-ui-small tracking-widest">REGISTERED</span>
          </div>
          <div className="flex flex-col items-center gap-1 grayscale brightness-150">
            <span className="font-data-bold text-[24px]">MSME</span>
            <span className="text-ui-small tracking-widest">MINISTRY OF INDIA</span>
          </div>
          <div className="flex items-center gap-4 opacity-70">
            <span className="material-symbols-outlined text-tertiary text-4xl">account_balance</span>
            <div className="text-left">
              <p className="font-ui-small text-ui-small tracking-wider">MINISTRY OF COMMERCE</p>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant">Govt of India Recognized</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Aman Difference */}
      <section className="px-[5vw] py-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[32px] mb-20">
          <div className="md:col-span-5">
            <span className="font-ui-small text-ui-small tracking-[0.3em] uppercase text-tertiary mb-4 block reveal-on-scroll">
              The Aman Difference
            </span>
            <h2 className="font-h2 text-h2 mb-8 reveal-on-scroll">Uncompromising standards in every slab.</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-body-m text-on-surface-variant max-w-lg reveal-on-scroll">
              For four decades, Aman Marble Industries has been the silent backbone behind iconic monuments and
              residential masterpieces globally. Our vertical integration from quarry to shipping ensures pure quality.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
          {[
            {
              icon: 'landscape',
              title: 'Quarry direct sourcing',
              desc: 'Direct access to the heart of Makrana and major quarries ensures our clients receive the first choice of the lot, without intermediaries.',
            },
            {
              icon: 'precision_manufacturing',
              title: 'Italian tech processing',
              desc: 'Utilizing state-of-the-art Italian machinery for mirror-finish polishing and precision diamond-wire cutting for architectural perfection.',
            },
            {
              icon: 'public',
              title: 'Global Logistics Hub',
              desc: 'From the center of Rajasthan to any port on the planet. Our dedicated export division handles custom crating and seamless shipping.',
            },
          ].map((feature, i) => (
            <div
              key={feature.title}
              className="group p-10 bg-surface-container border border-outline-variant/10 hover:border-tertiary/40 transition-colors reveal-on-scroll"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span
                className="material-symbols-outlined text-4xl text-tertiary mb-8"
                style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}
              >
                {feature.icon}
              </span>
              <h4 className="font-h4 text-h4 mb-4">{feature.title}</h4>
              <p className="text-body-m text-on-surface-variant">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="bg-surface-container-low py-[160px]">
        <div className="px-[5vw]">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 reveal-on-scroll">
            <h2 className="font-h2 text-h2">Curated Collections</h2>
            <div className="flex gap-1 bg-background p-1 border border-outline-variant/20">
              <button className="px-6 py-2 font-ui-small text-ui-small tracking-widest uppercase bg-tertiary text-on-tertiary">
                White Makrana
              </button>
              <button className="px-6 py-2 font-ui-small text-ui-small tracking-widest uppercase text-on-surface-variant hover:text-white transition-colors">
                Albeta
              </button>
              <button className="px-6 py-2 font-ui-small text-ui-small tracking-widest uppercase text-on-surface-variant hover:text-white transition-colors">
                Kota
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
            {[
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsdu0pv992KwByGsTb9RjyLzue-8J7ksn-3vm42Zwwou-xzGwf47c6u0t3jJMKnwwI4nZfU1ZWnoPtpo6ae_znjoYihNbp_Y2mhIRYOZgMl7hpkqSFPibJ1u8MhCy2DHac2WM1wJ-PthNCSfGANvl577g7jcHsivtSpzW0eV3CkYFRG12Rp5tzIoA62yWSjkyUkoxHFuBmZcx3gV9P0oULGzho9N1oZjtwjl2q6SRK6RFZSjLhjYM6Jod5S0VIWO0t3UMKQLDl6nA',
                grade: 'Premium Grade',
                name: 'Pure Makrana White',
                spec: '0.02% Absorption',
                tall: false,
              },
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVVH5DvSRhqOwfz9ylcffAOsgv9ab_O2kUJmI0JJoo2jsZzBSAdgUDGxj2ONYAYwSIqdlXkuiMKqLA285QyD5PVcKAAq7a7L3tDxK1GCJQICGHdXNJxxxVAsxcG-wcMywiij2Cdxsueejg-7tzcf2E7BqbNkstrYJ4csUxT0S95NLF6JiWsBtp5dW_rJOG_z15J0T3jgmgrkwIlWta4LmPEdVCymgwN7V5PpoId9dFtzKC_8ZxAO8U_R4Z5g1-oLq1OkNUbK1L-dY',
                grade: 'Selection Choice',
                name: 'Albeta Cross',
                spec: '98% Calcide',
                tall: true,
              },
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBebA4DbGoBs4-BQaoAm-0KTkKxIOcJ5prQWL65ao9PIpDd6VA1-M7PO0dTEQy62IofHgx43mecEo_-PU7My9xetGqhmz8dAxxOypqEoqR-_srScGGzPlorCxeRpLxIvB47RlZ5b0eBYyBb1GhO0Lt1LUtBWDOwKr7Vi49RIlTZEfZtnDNuKkdJQOwywv1geICqKort-XL8ZAkWL7_zuPSSF4OWpxfPChbAG84QPznj6sBt1T7j7hPPL6z2cjA8_sZ3JmjruJmBfpQ',
                grade: 'Exclusive Export',
                name: 'Dark Heritage',
                spec: 'High Durability',
                tall: false,
              },
            ].map((item, i) => (
              <div
                key={item.name}
                className={`group relative aspect-[3/4] overflow-hidden bg-surface-container-highest cursor-pointer reveal-on-scroll ${
                  item.tall ? 'lg:mt-12' : ''
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <img
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={item.img}
                  alt={item.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent p-10 flex flex-col justify-end">
                  <span className="font-ui-small text-ui-small tracking-widest text-tertiary mb-2 uppercase">
                    {item.grade}
                  </span>
                  <h3 className="font-h3 text-h3 text-white mb-4">{item.name}</h3>
                  <div className="h-px w-0 group-hover:w-full bg-tertiary transition-all duration-500 mb-6" />
                  <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <span className="font-data-bold text-data-bold text-tertiary">{item.spec}</span>
                    <span className="material-symbols-outlined text-white">north_east</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Export Map */}
      <section className="px-[5vw] py-[160px] overflow-hidden">
        <div className="flex flex-col items-center text-center mb-16 reveal-on-scroll">
          <span className="font-ui-small text-ui-small tracking-[0.3em] uppercase text-tertiary mb-4 block">
            Global Footprint
          </span>
          <h2 className="font-h2 text-h2 mb-4">From India to the 7 Continents.</h2>
          <p className="text-body-m text-on-surface-variant max-w-xl">
            Our stones anchor luxury developments from the skyscrapers of Dubai to the heritage villas of Tuscany.
          </p>
        </div>
        <div className="relative w-full h-[600px] bg-surface-container-highest/20 rounded-xl overflow-hidden border border-outline-variant/10">
          <div
            className="absolute inset-0 opacity-20 grayscale contrast-125 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/World_map_blank_without_borders.svg/1920px-World_map_blank_without_borders.svg.png')",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-tertiary/20 rounded-full animate-ping" />
              <div className="w-3 h-3 bg-tertiary rounded-full relative z-10 shadow-[0_0_15px_rgba(223,194,159,0.8)]" />
              <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-background/80 backdrop-blur px-3 py-1 text-[10px] font-data-bold border border-tertiary/30">
                MAKRANA HQ
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 left-12 flex gap-12">
            <div>
              <span className="font-display text-h3 text-white">45+</span>
              <p className="font-ui-small text-ui-small tracking-widest text-on-surface-variant uppercase">Countries</p>
            </div>
            <div>
              <span className="font-display text-h3 text-white">1.2M+</span>
              <p className="font-ui-small text-ui-small tracking-widest text-on-surface-variant uppercase">
                Sqft Exported
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="px-[5vw] py-[160px] relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -z-10" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[32px] items-center">
          <div className="md:col-span-5 relative reveal-on-scroll">
            <div className="aspect-[4/5] bg-surface-container-highest overflow-hidden border-8 border-surface">
              <img
                className="w-full h-full object-cover grayscale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBCLUeMbVvEEV8J2ChY97IUEk6V-XSDARjlWi1-aV_8hpvK-R6UGpcphLkEGR3QwsR6IfKbs9h3ek6R4bcJTiTSemwhiF8ifbi3pMzY-QEgoVMi-_2rCHM25xVLcDyUmoSim_Js9wBv5G0yfIkUvXjVyxH1je50zUUc4C0CJBaq9S0qt7oRublOuuaJuRwIv85HwL9bYjPKS4LD7PSBjkOOyg0ltRoChOoKCwNGoMBdYPABo1-G1eVjNh5hNhGlChN-pdLH1CS52k"
                alt="Mohd Iliyas - CEO"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-tertiary p-12 hidden lg:block">
              <span
                className="material-symbols-outlined text-white text-6xl"
                style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}
              >
                format_quote
              </span>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7 py-12 reveal-on-scroll">
            <span className="font-ui-small text-ui-small tracking-[0.3em] uppercase text-tertiary mb-8 block">
              Leadership Perspective
            </span>
            <blockquote className="font-h3 text-h3 text-white italic mb-10 leading-relaxed">
              &ldquo;Marble is not just a building material; it is a piece of Earth&rsquo;s history. At Aman, we
              don&rsquo;t just export stone; we export India&rsquo;s heritage of craftsmanship and the geological poetry
              of Makrana.&rdquo;
            </blockquote>
            <div>
              <h4 className="font-h4 text-h4 text-white">Mohd Iliyas</h4>
              <p className="font-ui-small text-ui-small tracking-widest text-on-surface-variant uppercase">
                Founder &amp; CEO, Aman Marble Industries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[5vw] py-[160px]">
        <div className="bg-surface-container-highest p-16 md:p-24 relative overflow-hidden text-center reveal-on-scroll">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDmJLhfYzGGKkKtzxjM10Aljh6upNqS_QFZnG5h1vrpFyh371mcaGzEs4XvvmCyCbty6pi_o29aJOv3FLKqZGTP59SnW7ppFvmcCts-5HH4XV1ct9K5SwI4BMamsH3W3shPVLCt3O0jQtGxivYDI-lAWmche_bSWEO43LOUsrB-CTMKelZXGTQ0NapCdn6dNGdPL9nTiuJ0VMZfpZq_ropFCfHI17u0DWuyQgwTbd6VzaWwrULvDc2FU-POtlfgARaD_BXjLnicwuo')",
            }}
          />
          <div className="relative z-10">
            <h2 className="font-h1 text-h1 text-white mb-8">Ready to bring stone to life?</h2>
            <p className="text-body-l text-on-surface-variant mb-12 max-w-2xl mx-auto">
              Discuss your project specifications with our export specialists. We provide detailed CAD planning and
              sample shipping globally.
            </p>
            <Link
              href="/inquiry"
              className="inline-block px-16 py-6 bg-white text-black font-ui-small text-ui-small tracking-[0.3em] uppercase font-bold hover:bg-tertiary transition-all duration-300"
            >
              Start Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
