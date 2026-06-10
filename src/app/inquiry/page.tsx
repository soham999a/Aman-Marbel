'use client'

import { useState } from 'react'

export default function InquiryPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const totalSteps = 5

  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1)
    } else {
      setSubmitted(true)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1)
  }

  return (
    <>
      {/* Navigation spacer */}
      <div className="pt-32 pb-[160px] px-[5vw]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[32px]">
          {/* Left Column */}
          <div className="lg:col-span-8">
            <header className="mb-12">
              <span className="font-ui-small text-ui-small text-tertiary uppercase tracking-widest mb-4 block">
                B2B Solutions
              </span>
              <h1 className="font-h1 text-h1 text-on-surface mb-6">Build Your Custom Quote</h1>
              <p className="text-body-l text-on-surface-variant max-w-2xl">
                Tailor your stone requirements precisely. Our global logistics team will process your inquiry with
                architectural precision.
              </p>
            </header>

            <div className="bg-surface-container-low p-8 md:p-12 border border-outline-variant/10 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-1 transition-all duration-500"
                style={{ width: `${progress}%`, backgroundColor: submitted ? '#22c55e' : '#dfc29f' }}
              />

              {submitted ? (
                <div className="text-center py-20 animate-in fade-in zoom-in duration-700">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-tertiary/10 text-tertiary mb-8">
                    <span
                      className="material-symbols-outlined text-5xl"
                      style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}
                    >
                      check_circle
                    </span>
                  </div>
                  <h2 className="font-h2 text-h2 mb-4">Request Transmitted</h2>
                  <p className="text-body-l text-on-surface-variant mb-12">
                    Our Makrana hub has received your blueprint. An expert will reach out within 24 business hours.
                  </p>
                  <a
                    className="inline-flex items-center gap-3 bg-surface-bright px-8 py-4 border border-outline-variant/30 hover:border-tertiary transition-all group cursor-pointer"
                    href="#"
                  >
                    <span className="material-symbols-outlined text-tertiary">download</span>
                    <span className="font-data-bold text-on-surface">Download 2024 Inventory Catalog</span>
                  </a>
                </div>
              ) : (
                <>
                  {/* Step 1 */}
                  <div className={`transition-all duration-500 ${currentStep === 1 ? '' : 'hidden'}`}>
                    <h3 className="font-h3 text-h3 mb-8">01. Select Material Category</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { value: 'marble', icon: 'foundation', label: 'Marble' },
                        { value: 'granite', icon: 'texture', label: 'Granite' },
                        { value: 'onyx', icon: 'diamond', label: 'Onyx' },
                      ].map((opt) => (
                        <label key={opt.value} className="cursor-pointer group">
                          <input
                            defaultChecked={opt.value === 'marble'}
                            className="hidden peer"
                            name="category"
                            type="radio"
                            value={opt.value}
                          />
                          <div className="p-6 border border-outline-variant/20 peer-checked:border-tertiary peer-checked:bg-tertiary/5 transition-all">
                            <span className="material-symbols-outlined text-3xl mb-4 block text-on-surface-variant group-hover:text-tertiary">
                              {opt.icon}
                            </span>
                            <span className="font-data-bold text-data-bold block">{opt.label}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className={`transition-all duration-500 ${currentStep === 2 ? '' : 'hidden'}`}>
                    <h3 className="font-h3 text-h3 mb-8">02. Quantity &amp; Logistics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-6">
                        <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                          Amount
                        </label>
                        <input
                          className="bg-transparent border-0 border-b border-outline-variant/20 w-full py-4 text-h4 font-display text-on-surface focus:border-tertiary focus:ring-0 transition-colors"
                          placeholder="Enter value"
                          type="number"
                        />
                      </div>
                      <div className="space-y-6">
                        <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                          Unit Type
                        </label>
                        <select className="bg-transparent border-0 border-b border-outline-variant/20 w-full py-4 text-body-l text-on-surface appearance-none focus:border-tertiary focus:ring-0 transition-colors">
                          <option value="sqft" className="bg-surface">Square Feet (sq.ft)</option>
                          <option value="tons" className="bg-surface">Tons</option>
                          <option value="containers" className="bg-surface">Full Containers</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className={`transition-all duration-500 ${currentStep === 3 ? '' : 'hidden'}`}>
                    <h3 className="font-h3 text-h3 mb-8">03. Surface Treatment</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        {
                          value: 'polished',
                          label: 'Polished',
                          img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXzxxqUh4WXHyryvon6KjpK3Mv7SDQEyMdF2sjry_qeiAMsl_HwP1RAIOCot6aYpysH_G6kmaQnZsWUlVYOR1ZnbtXlwEOLnWyOkkCo1xqXzA8oNF23u4tc1sGXwWPCreud7hUvt63FVrv8pNx8CU5bVbMSGrixfu0wCYrql0lviffMQn8nY_uPzF8ueRs5mxvYod2TwVyofEiB-ETcac0cevQ0i6I8p9_CnYwHGsU6WCF78j48EyF2qRd3mG9hAWiU4mA6gQBZhs',
                        },
                        {
                          value: 'honed',
                          label: 'Honed',
                          img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYcTULo0eWsfJVAvFk9O7zA8CWvsl9HAzjKUELv5Au6g2FzbzCcckJt6P8ftRnFmDDtHD35_g-Qo0vJjF01nUlNrw6Cc3X5QE7TA3-uHbUBCF0rjxU4BCoEt1sMVAJuzViJQ0xWlkE9vwBOQYIDD-Vg-15TwbD1xXqBC3HGP8CVqAvb1JTeHMoWr724YMoqAZpRcqxhXAfofFp4GKHsE4aVBDbZ2yGZGnf3EjoqgUg19wiX3K1mmqGG3RNyAcxUR6VCAGqFF0VTU4',
                        },
                        {
                          value: 'leather',
                          label: 'Leather',
                          img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWCsSNKBt-SIxa97ku5h-2SmdzKxQLdZLTzdlv6U89j6-PVnWkcfbLVcBecJJ7cEH0H2_A0CKkMImO-mr2qrvD20OiSgJyFpCXqzxTvc6lkLC5bzZ2tKF9-YBs02xY5dttH8Wzp_KPP7y-5d8hsoL5HRw-Aczi8n4ZvzLuvpGJ2jDE3oQobxAhQnRxTqvWrsHJhRPpKpVbsXn1NcaWUBvdRmOLLBlBHNeCxbO6R4m6coBef_an_E2-BDOUNoycuUL-EOwPnv2HY8o',
                        },
                      ].map((opt) => (
                        <label key={opt.value} className="cursor-pointer relative">
                          <input
                            defaultChecked={opt.value === 'polished'}
                            className="hidden peer"
                            name="finish"
                            type="radio"
                            value={opt.value}
                          />
                          <div className="aspect-[4/3] overflow-hidden border border-outline-variant/20 peer-checked:border-tertiary">
                            <img
                              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                              src={opt.img}
                              alt={opt.label}
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                              <span className="font-data-bold text-white uppercase tracking-wider">{opt.label}</span>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className={`transition-all duration-500 ${currentStep === 4 ? '' : 'hidden'}`}>
                    <h3 className="font-h3 text-h3 mb-8">04. Project Documents</h3>
                    <div className="border-2 border-dashed border-outline-variant/20 p-12 text-center group hover:border-tertiary transition-colors cursor-pointer">
                      <input className="hidden" id="file-upload" type="file" />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 group-hover:text-tertiary transition-colors block">
                          upload_file
                        </span>
                        <p className="text-body-l mb-2">Upload reference drawings or image</p>
                        <p className="text-ui-small text-on-surface-variant">Max size 20MB. Format: PDF, PNG, JPG</p>
                      </label>
                    </div>
                  </div>

                  {/* Step 5 */}
                  <div className={`transition-all duration-500 ${currentStep === 5 ? '' : 'hidden'}`}>
                    <h3 className="font-h3 text-h3 mb-8">05. Partnership Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                      {[
                        { label: 'Full Name', placeholder: 'John Doe', type: 'text' },
                        { label: 'Company Email', placeholder: 'john@architecture.com', type: 'email' },
                        { label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' },
                        { label: 'Company Name', placeholder: 'Global Structures Ltd.', type: 'text' },
                      ].map((field) => (
                        <div key={field.label} className="space-y-4">
                          <label className="font-ui-small text-ui-small text-on-surface-variant uppercase tracking-widest block">
                            {field.label}
                          </label>
                          <input
                            className="bg-transparent border-0 border-b border-outline-variant/20 w-full py-2 text-on-surface focus:border-tertiary focus:ring-0 transition-colors"
                            placeholder={field.placeholder}
                            type={field.type}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between items-center pt-12 border-t border-outline-variant/10">
                    <button
                      onClick={handlePrev}
                      className={`flex items-center gap-2 font-ui-small text-ui-small uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors ${
                        currentStep === 1 ? 'opacity-0 pointer-events-none' : ''
                      }`}
                    >
                      <span className="material-symbols-outlined">arrow_back</span>
                      Previous
                    </button>
                    <button
                      onClick={handleNext}
                      className="bg-tertiary text-on-tertiary px-10 py-4 font-data-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                    >
                      {currentStep === totalSteps ? 'Submit Inquiry' : 'Next Step'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-[32px]">
            <div className="bg-surface-container-high p-8 border border-outline-variant/10">
              <h4 className="font-h4 text-h4 mb-8">Establish Connection</h4>
              <div className="space-y-8">
                {[
                  { icon: 'call', label: 'Direct Procurement', value: '+91 99281 55918' },
                  { icon: 'mail', label: 'Electronic Mail', value: 'aman_marble@yahoo.com' },
                  { icon: 'location_on', label: 'Global Headquarters', value: 'Borawad Road, Makrana,\nRajasthan 341505, India' },
                ].map((item) => (
                  <div key={item.icon} className="flex gap-4">
                    <span className="material-symbols-outlined text-tertiary">{item.icon}</span>
                    <div>
                      <p className="font-ui-small text-ui-small text-on-surface-variant uppercase mb-1">{item.label}</p>
                      <p className="font-data-bold text-on-surface text-lg whitespace-pre-line">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-high aspect-square border border-outline-variant/10 overflow-hidden relative grayscale group">
              <img
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHWZzSUyZ-web1pCxpjlL5oUgRqHuBBG4XFL1J5rY4kETLoRXAZV7rad8IfoX4pQCxCQE0qzBp1Gv_BgxYFn6HtKw4KDxkXUqJbYBQ3AKYlt1HXdhUBlOMADzWTfeNXbC9eEJGORx7yOA-k1CdOm8A6tUpadewdRr6Q-4up2i8QIes-XhHpUZAJzCSkdzdYJ7pzV9W_Nk7pJE0eT9oYt093GbvLIgT8cgmqkNq3Z5c3hl6dfJVtu6sASeny-9fBJJVZ59tHYUijJg"
                alt="Makrana Map"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-4 h-4 bg-tertiary rounded-full animate-ping" />
                <div className="absolute w-3 h-3 bg-tertiary rounded-full" />
              </div>
              <div className="absolute bottom-4 left-4 bg-surface p-3 border border-outline-variant/20">
                <p className="font-ui-small text-ui-small uppercase tracking-widest text-on-surface">
                  View on Google Maps
                </p>
              </div>
            </div>

            <div className="p-8 border border-outline-variant/10 text-center">
              <span
                className="material-symbols-outlined text-tertiary text-4xl mb-4 block"
                style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}
              >
                verified_user
              </span>
              <p className="font-h4 text-h4 mb-2">Heritage Guaranteed</p>
              <p className="text-ui-small text-on-surface-variant uppercase tracking-widest">
                35+ Years of Export Excellence
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
