import Link from 'next/link'

const sectors = [
  {
    title: 'Architecture Firms',
    desc: 'We partner with leading architecture studios globally, providing bespoke stone solutions for landmark commercial and institutional projects.',
    icon: 'apartment',
    stats: '200+ firm partnerships',
  },
  {
    title: 'Hotel & Hospitality',
    desc: 'From luxury resort chains to boutique hotels, our marble defines the lobby, the spa, and every guest experience.',
    icon: 'hotel',
    stats: '150+ hotel projects',
  },
  {
    title: 'Luxury Residences',
    desc: 'Private estates, penthouses, and villas — we source and install the finest stone for the world\'s most discerning homeowners.',
    icon: 'villa',
    stats: '500+ residential projects',
  },
  {
    title: 'International Traders',
    desc: 'B2B stone traders and distributors rely on Aman for consistent quality, competitive pricing, and reliable logistics.',
    icon: 'warehouse',
    stats: '18+ export countries',
  },
  {
    title: 'Government & Heritage',
    desc: 'We supply stone for restoration projects, public monuments, and government buildings requiring certified heritage materials.',
    icon: 'account_balance',
    stats: '40+ heritage projects',
  },
  {
    title: 'Interior Designers',
    desc: 'Designers trust our curated collection for bespoke feature walls, flooring, and custom stone furniture pieces.',
    icon: 'design_services',
    stats: '1000+ design collaborations',
  },
]

export default function SectorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-[5vw]">
        <div className="max-w-4xl">
          <p className="font-ui-small text-ui-small tracking-widest uppercase text-tertiary mb-6">
            Industries We Empower
          </p>
          <h1 className="font-display text-h1 md:text-display mb-10 leading-none">
            Sectors We Serve
          </h1>
          <p className="text-body-l text-on-surface-variant max-w-2xl">
            From foundational infrastructure to the finest residential interiors, Aman Marble is the preferred choice
            across every tier of the built environment.
          </p>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="px-[5vw] mb-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {sectors.map((s) => (
            <div
              key={s.title}
              className="bg-surface-container border border-outline-variant/10 p-10 hover:border-tertiary/40 transition-all group"
            >
              <span
                className="material-symbols-outlined text-4xl text-tertiary mb-6 block"
                style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}
              >
                {s.icon}
              </span>
              <h3 className="font-h4 text-h4 mb-3">{s.title}</h3>
              <p className="text-body-m text-on-surface-variant mb-6">{s.desc}</p>
              <span className="font-ui-small text-ui-small text-tertiary tracking-widest">{s.stats}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-[5vw] py-[160px] text-center relative">
        <div className="max-w-2xl mx-auto border border-outline-variant/20 p-16 md:p-24">
          <h2 className="font-h2 text-h2 mb-6">Not Sure Where You Fit?</h2>
          <p className="text-body-l text-on-surface-variant mb-10">
            Contact our sector specialists for a personalized consultation on your project requirements.
          </p>
          <Link
            href="/inquiry"
            className="inline-block px-12 py-4 bg-tertiary text-on-tertiary font-ui-small uppercase tracking-widest hover:opacity-90 transition-all"
          >
            Get Sector Consultation
          </Link>
        </div>
      </section>
    </>
  )
}
