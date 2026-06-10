import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/20 bg-surface-container-lowest">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-[32px] px-[5vw] py-[160px]">
        <div className="md:col-span-4">
          <div className="font-display text-h3 text-on-surface mb-6">
            AMAN MARBLE
          </div>
          <p className="text-body-m text-on-surface-variant mb-8 max-w-sm">
            Global leaders in luxury stone exports. Certified by the Federation of Indian Export Organisations (FIEO)
            and recognized by the Government of India.
          </p>
          <div className="flex gap-4">
            <span className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center cursor-pointer hover:text-tertiary hover:border-tertiary transition-all material-symbols-outlined text-sm">
              public
            </span>
            <span className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center cursor-pointer hover:text-tertiary hover:border-tertiary transition-all material-symbols-outlined text-sm">
              alternate_email
            </span>
          </div>
        </div>
        <div className="md:col-span-2 md:col-start-6">
          <h5 className="font-ui-small text-ui-small tracking-widest uppercase text-white mb-8">Navigation</h5>
          <ul className="space-y-4 text-body-m text-on-surface-variant">
            <li><Link href="/portfolio" className="hover:text-tertiary transition-colors">Stone Portfolio</Link></li>
            <li><Link href="/global-reach" className="hover:text-tertiary transition-colors">Export Map</Link></li>
            <li><Link href="/story" className="hover:text-tertiary transition-colors">Quarry Heritage</Link></li>
            <li><Link href="/inquiry" className="hover:text-tertiary transition-colors">Request Catalog</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h5 className="font-ui-small text-ui-small tracking-widest uppercase text-white mb-8">Compliance</h5>
          <ul className="space-y-4 text-body-m text-on-surface-variant">
            <li><Link href="/credentials" className="hover:text-tertiary transition-colors">FIEO Profile</Link></li>
            <li><Link href="/credentials" className="hover:text-tertiary transition-colors">GST Certification</Link></li>
            <li><Link href="/credentials" className="hover:text-tertiary transition-colors">MSME Details</Link></li>
            <li><Link href="/credentials" className="hover:text-tertiary transition-colors">Trade Policy</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h5 className="font-ui-small text-ui-small tracking-widest uppercase text-white mb-8">Newsletter</h5>
          <p className="text-body-m text-on-surface-variant mb-6">
            Receive stone trends and inventory updates directly from the source.
          </p>
          <div className="flex border-b border-outline-variant/50 focus-within:border-tertiary transition-all">
            <input
              className="bg-transparent border-none focus:ring-0 w-full py-4 text-sm text-on-surface placeholder:text-outline-variant"
              placeholder="Your Email"
              type="email"
            />
            <button className="text-tertiary material-symbols-outlined px-2">arrow_right_alt</button>
          </div>
        </div>
        <div className="md:col-span-12 pt-16 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-body-m text-on-surface-variant">
            &copy; {new Date().getFullYear()} Aman Marble Industries. All rights reserved.
          </p>
          <div className="flex gap-12 font-ui-small text-ui-small tracking-widest uppercase text-on-surface-variant">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Legal</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
