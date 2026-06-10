'use client'

import { useState } from 'react'

const articles = [
  {
    date: '15 Mar 2024',
    category: 'Industry Insight',
    title: 'Makrana Marble: The Stone That Built the Taj Mahal',
    excerpt:
      'Explore the geological origin, historical significance, and modern-day applications of the world\'s most celebrated marble.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoRP7z1rniu9oZHduGfyPj20nSqaiNc5J-0THjTSyrBn2KZwtwZGiiK4IEpBDHBi65EvMz85oUyVnmsYjwMSN7s5ohjJl3JHB5X5APj7dpcCIirMgAKVzaqeigyB3bxTIaLEp9IkUDfXTERnKn-PK0LbunsyrSlYyNWiOPJlIqnwxgPgYQ5vB0dJX-3JjTslijFs19zs41stnJCR3BNmKksyR33IfrkM_oZarpXtpdhWrns3nF_ebdKsHlVsZiHT2QzFHdWfQ7POk',
  },
  {
    date: '28 Feb 2024',
    category: 'Project Case Study',
    title: 'Behind the Build: Luxury Resort in the Maldives',
    excerpt:
      'How Aman Enterprises supplied 50,000 sq.ft of hand-selected marble for an ultra-luxury resort in the Indian Ocean.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9tZt5hetqw7xEckMR-oW1V6pcYy3aTlJIYe_C0_SY-SWOc9BnuTNAz-68hAujIyJ9ci0f53CNBgTTfDXHzwUeOU750zgyvCGph3qZAcr5WavNbkfiJhjfs8PEeGItPZmPj66HAfo-DYVxMMe0IlePvYzGe9kA-3YpjgF0yo-HNBhtEtvqRVP6wme7nSeiHzC9Cm2O8vgarbb3XNiStKTE1cj7Lk4U6DD5lWaZD6EqWVXf5q8iz7LOqs4cLJuAWku3AgfpxMrM6lw',
  },
  {
    date: '10 Feb 2024',
    category: 'Behind the Scenes',
    title: 'A Day at the Quarry: Inside Our Makrana Operations',
    excerpt:
      'Photographic journey through the extraction process — from raw mountain face to precision-cut blocks ready for export.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2dSzU_gs2P7rZF8aOUB7Ys199gj46KF4Om_HDpb0OKNh8x9WvSE8wTrA02hdhAuJDFRreV9CNhhBCEBuBxmu3nSLM2qCuJ2e0mga2F9wQaktvL2xSZiPnuNTwAwZHG314Hmv-CnsZmlNr_XGkdUarxZM3JlXgz0ctZfxTug71we8UBLPzNDWCUunoRBGay4uHwC1ZYBVeofZtZSDLpfWPaesjarEdOIOJYK2wbS7-8-x8Cq0TqwqtvoF5wMlqOt8FIzYxFji5DOs',
  },
  {
    date: '22 Jan 2024',
    category: 'Trend Report',
    title: '2024 Marble Trends: What Architects Are Specifying',
    excerpt:
      'From book-matched veining to sustainable sourcing — the top stone trends shaping luxury architecture this year.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBebA4DbGoBs4-BQaoAm-0KTkKxIOcJ5prQWL65ao9PIpDd6VA1-M7PO0dTEQy62IofHgx43mecEo_-PU7My9xetGqhmz8dAxxOypqEoqR-_srScGGzPlorCxeRpLxIvB47RlZ5b0eBYyBb1GhO0Lt1LUtBWDOwKr7Vi49RIlTZEfZtnDNuKkdJQOwywv1geICqKort-XL8ZAkWL7_zuPSSF4OWpxfPChbAG84QPznj6sBt1T7j7hPPL6z2cjA8_sZ3JmjruJmBfpQ',
  },
  {
    date: '05 Jan 2024',
    category: 'Company News',
    title: 'Aman Marble Receives FIEO Export Excellence Award',
    excerpt:
      'Recognition for outstanding contribution to India\'s natural stone export sector and commitment to global quality standards.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4HGVUBGLINNVLhExui_ZBi5oFiMndoe8qGGEZ3JcPoDQn5Jc6zf7ctY7Mj7K41-ttBURQ7UWQzGYUSLmKYzEhwp2OOye4fArzyoT9y73ptFFRDhZGxMpnCUKOD57tBSdgbw4rgxM6fMKHG-F2Rre8viYXchwQqSdYYWd3BOxx53qj3RT43i74sGh6_KYjlmlIbcMdgzjpOAXu_Q668RjepCzzkt8rUYEHBXfDWFXOVtcY7ipiNKL6gk1b7EJgUEURbOUqf6tGQ6Q',
  },
  {
    date: '18 Dec 2023',
    category: 'Industry Insight',
    title: 'Understanding Marble Grades: A Buyer\'s Guide',
    excerpt:
      'A comprehensive guide to marble classification, from commercial grade A to exclusive premium select — what architects need to know.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrwAXx0NabBFhiBtP6FyViF1q_b9pcliYoudlDXBU2dd2_KpWCsvrWZ0fXF4x9M7YWYirBFe_52UQTA7UsyT3PLqxRH4N0hGSvmwBOuqRTkMZGeNKi9zEZmQvzOXM591kwxNs2oQWMsDDUUfdRGccfBT8OUQNX9Cv-3TDqdMsr_URCYQ88_yYAouRpe3EDlKzrPGs9BTaN704iVQi_gWq1W-LmAmyVhATBg23e440_n6-03mLTDeA9bTyvpnHOYRj3Jre8QNpvsuA',
  },
]

const categories = ['All', 'Industry Insight', 'Project Case Study', 'Behind the Scenes', 'Trend Report', 'Company News']

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? articles : articles.filter((a) => a.category === activeCategory)

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-[5vw]">
        <div className="max-w-4xl">
          <p className="font-ui-small text-ui-small tracking-widest uppercase text-tertiary mb-6">Resources</p>
          <h1 className="font-display text-h1 md:text-display mb-10 leading-none">
            News &amp; Insights
          </h1>
          <p className="text-body-l text-on-surface-variant max-w-2xl">
            Industry trends, project case studies, and behind-the-scenes stories from the world of natural stone.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-[5vw] mb-16 overflow-x-auto scroll-hide">
        <div className="flex gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 font-ui-small text-ui-small uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-surface-container border border-outline-variant/20 text-on-surface-variant hover:border-tertiary/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="px-[5vw] mb-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {filtered.map((article) => (
            <article
              key={article.title}
              className="group bg-surface-container border border-outline-variant/10 overflow-hidden hover:border-tertiary/40 transition-all cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={article.image}
                  alt={article.title}
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-ui-small text-ui-small text-tertiary uppercase tracking-widest">
                    {article.category}
                  </span>
                  <span className="text-ui-small text-on-surface-variant">{article.date}</span>
                </div>
                <h3 className="font-h4 text-h4 mb-4 group-hover:text-tertiary transition-colors">{article.title}</h3>
                <p className="text-body-m text-on-surface-variant">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
