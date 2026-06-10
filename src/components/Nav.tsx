'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const links = [
  { href: '/story', label: 'Story' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/credentials', label: 'Credentials' },
  { href: '/inquiry', label: 'Inquiry Hub' },
]

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 flex justify-between items-center px-[5vw] transition-all duration-300 ${
        scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="flex items-center gap-6">
        <Link href="/" className="font-display text-h4 text-on-surface tracking-tighter flex items-center gap-3">
          <span className="text-tertiary">AMAN</span>
          <span className="hidden sm:inline">MARBLE</span>
        </Link>
        <div className="hidden lg:flex items-center border-l border-outline-variant/30 pl-6">
          <span className="font-ui-small text-ui-small tracking-widest text-on-surface-variant">
            GOVT. OF INDIA RECOGNIZED EXPORT HOUSE
          </span>
        </div>
      </div>
      <div className="hidden md:flex items-center space-x-8 font-ui-small text-ui-small tracking-widest uppercase">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`transition-colors duration-300 ${
              pathname === link.href
                ? 'text-primary border-b-2 border-primary pb-1'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button className="md:hidden material-symbols-outlined text-primary">menu</button>
      </div>
    </nav>
  )
}
