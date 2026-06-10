import Link from 'next/link'

const credentials = [
  {
    title: 'FIEO Registration',
    body: 'Federation of Indian Export Organisations – Recognised Export House status. This certification confirms Aman Marble Industries as a trusted player in international trade.',
    icon: 'verified',
  },
  {
    title: 'IEC Number',
    body: 'Importer Exporter Code (IEC) issued by the DGFT, Ministry of Commerce, Government of India. Authorized to engage in cross-border stone trade.',
    icon: 'badge',
  },
  {
    title: 'GST Compliant',
    body: 'Registered under the Goods and Services Tax regime, ensuring full tax compliance and transparency in all domestic and export transactions.',
    icon: 'receipt_long',
  },
  {
    title: 'MSME Registered',
    body: 'Ministry of Micro, Small & Medium Enterprises, Government of India. Certified as a quality-driven manufacturing and export enterprise.',
    icon: 'factory',
  },
  {
    title: 'Supreme Court Legacy',
    body: 'Our Makrana marble has been specified in landmark Indian architecture, including references in Supreme Court heritage documentation.',
    icon: 'account_balance',
  },
  {
    title: 'Global Shipping Partners',
    body: 'Associated with leading international freight carriers ensuring safe, insured, and timely delivery of stone consignments worldwide.',
    icon: 'local_shipping',
  },
]

export default function CredentialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-[5vw] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-tertiary/5 to-transparent -z-10" />
        <div className="max-w-4xl">
          <p className="font-ui-small text-ui-small tracking-widest uppercase text-tertiary mb-6">
            Government &amp; Trade
          </p>
          <h1 className="font-display text-h1 md:text-display mb-10 leading-none">
            Export Credentials
          </h1>
          <p className="text-body-l text-on-surface-variant max-w-2xl">
            Every consignment from Aman carries the weight of official recognition. We are fully registered, certified,
            and compliant with Indian &amp; international trade bodies.
          </p>
        </div>
      </section>

      {/* Credentials Grid */}
      <section className="px-[5vw] mb-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {credentials.map((c, i) => (
            <div
              key={c.title}
              className="bg-surface-container border border-outline-variant/10 p-10 hover:border-tertiary/40 transition-all group"
            >
              <span
                className="material-symbols-outlined text-4xl text-tertiary mb-6 block"
                style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}
              >
                {c.icon}
              </span>
              <h3 className="font-h4 text-h4 mb-4">{c.title}</h3>
              <p className="text-body-m text-on-surface-variant">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-[5vw] py-[160px] bg-surface-container-low text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-h2 text-h2 mb-6">Need Certified Documentation?</h2>
          <p className="text-body-l text-on-surface-variant mb-10">
            We provide full compliance dossiers, COO certificates, and material test reports with every shipment.
          </p>
          <Link
            href="/inquiry"
            className="inline-block px-12 py-4 bg-tertiary text-on-tertiary font-ui-small uppercase tracking-widest hover:opacity-90 transition-all"
          >
            Request Compliance Pack
          </Link>
        </div>
      </section>
    </>
  )
}
