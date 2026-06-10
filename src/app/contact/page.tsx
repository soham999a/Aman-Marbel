import Link from 'next/link'

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-[5vw]">
        <div className="max-w-4xl">
          <p className="font-ui-small text-ui-small tracking-widest uppercase text-tertiary mb-6">Get in Touch</p>
          <h1 className="font-display text-h1 md:text-display mb-10 leading-none">
            Contact Us
          </h1>
          <p className="text-body-l text-on-surface-variant max-w-2xl">
            Whether you&rsquo;re an architect specifying materials for your next project or a trader looking for a
            reliable supply partner — we&rsquo;re ready to respond.
          </p>
        </div>
      </section>

      {/* Contact Details */}
      <section className="px-[5vw] mb-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[64px]">
          <div className="space-y-12">
            {[
              {
                icon: 'call',
                label: 'Phone',
                value: '+91 99281 55918',
                sub: 'Direct line to procurement team',
              },
              {
                icon: 'mail',
                label: 'Email',
                value: 'aman_marble@yahoo.com',
                sub: 'We respond within 24 hours',
              },
              {
                icon: 'location_on',
                label: 'Head Office',
                value: 'Borawad Road, Makrana,\nRajasthan 341505, India',
                sub: 'Visit by appointment only',
              },
              {
                icon: 'schedule',
                label: 'Business Hours',
                value: 'Mon – Sat: 9:00 AM – 6:00 PM IST',
                sub: 'Sunday closed',
              },
            ].map((item) => (
              <div key={item.label} className="flex gap-6 group">
                <span className="material-symbols-outlined text-3xl text-tertiary mt-1">{item.icon}</span>
                <div>
                  <p className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="font-h4 text-h4 text-white whitespace-pre-line mb-1">{item.value}</p>
                  <p className="text-body-m text-on-surface-variant">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface-container-higher border border-outline-variant/10 p-10">
            <h3 className="font-h3 text-h3 mb-8">Send a Message</h3>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                    Name
                  </label>
                  <input className="bg-transparent border-0 border-b border-outline-variant/20 w-full py-3 text-on-surface focus:border-tertiary focus:ring-0 transition-colors" placeholder="Your name" type="text" />
                </div>
                <div className="space-y-3">
                  <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                    Email
                  </label>
                  <input className="bg-transparent border-0 border-b border-outline-variant/20 w-full py-3 text-on-surface focus:border-tertiary focus:ring-0 transition-colors" placeholder="your@email.com" type="email" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                  Subject
                </label>
                <input className="bg-transparent border-0 border-b border-outline-variant/20 w-full py-3 text-on-surface focus:border-tertiary focus:ring-0 transition-colors" placeholder="How can we help?" type="text" />
              </div>
              <div className="space-y-3">
                <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                  Message
                </label>
                <textarea
                  className="bg-transparent border border-outline-variant/20 w-full py-4 px-4 text-on-surface focus:border-tertiary focus:ring-0 transition-colors h-40"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-tertiary text-on-tertiary py-5 font-ui-small text-ui-small uppercase tracking-widest hover:opacity-90 transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="w-full h-[400px] bg-surface-container grayscale relative overflow-hidden">
        <img
          className="w-full h-full object-cover opacity-30"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHWZzSUyZ-web1pCxpjlL5oUgRqHuBBG4XFL1J5rY4kETLoRXAZV7rad8IfoX4pQCxCQE0qzBp1Gv_BgxYFn6HtKw4KDxkXUqJbYBQ3AKYlt1HXdhUBlOMADzWTfeNXbC9eEJGORx7yOA-k1CdOm8A6tUpadewdRr6Q-4up2i8QIes-XhHpUZAJzCSkdzdYJ7pzV9W_Nk7pJE0eT9oYt093GbvLIgT8cgmqkNq3Z5c3hl6dfJVtu6sASeny-9fBJJVZ59tHYUijJg"
          alt="Makrana Location"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="material-symbols-outlined text-6xl text-tertiary mb-4 block">location_on</span>
            <p className="font-h3 text-h3 text-white">Makrana, Rajasthan</p>
            <p className="text-body-m text-on-surface-variant mt-2">Borawad Road — Global Headquarters</p>
          </div>
        </div>
      </section>
    </>
  )
}
