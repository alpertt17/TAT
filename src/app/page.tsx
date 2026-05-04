import Hero from '@/components/Hero'
import LeadForm from '@/components/LeadForm'

export default function Home() {
  return (
    <main>
      <Hero />

      <section
        id="lead-form"
        className="bg-[#0A0A0A] px-6 py-24 flex justify-center"
      >
        <div className="w-full max-w-lg">
          <div className="mb-10 text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-[#6EE7B7]/40 text-[#6EE7B7] bg-[#6EE7B7]/10 mb-4">
              Free Audit
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Let&apos;s Talk About Your Growth
            </h2>
            <p className="mt-3 text-white/50">
              Fill in the form and we&apos;ll WhatsApp you within 2 hours with a personalised
              strategy — no obligation.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111111] p-8 shadow-xl shadow-black/40">
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  )
}
