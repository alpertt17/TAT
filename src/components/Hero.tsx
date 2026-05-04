'use client'

import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] as const } },
}

function BrowserMockup() {
  return (
    <div className="w-full max-w-[520px] rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10">
      {/* Chrome bar */}
      <div className="bg-[#1A1A1A] px-4 py-3 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <div className="ml-3 flex-1 bg-[#2A2A2A] rounded-md px-3 py-1 text-xs text-white/40 truncate">
          yourclinic.co.uk
        </div>
      </div>

      {/* Clinic website mockup */}
      <div className="bg-[#0F1117] p-6 space-y-5">
        {/* Nav */}
        <div className="flex items-center justify-between">
          <div className="h-4 w-24 rounded bg-[#6EE7B7]/30" />
          <div className="flex gap-3">
            <div className="h-3 w-12 rounded bg-white/10" />
            <div className="h-3 w-12 rounded bg-white/10" />
            <div className="h-7 w-20 rounded-md bg-[#6EE7B7]/80" />
          </div>
        </div>

        {/* Hero text block */}
        <div className="space-y-3 pt-4">
          <div className="h-6 w-3/4 rounded bg-white/20" />
          <div className="h-4 w-full rounded bg-white/10" />
          <div className="h-4 w-5/6 rounded bg-white/10" />
          <div className="h-10 w-36 rounded-lg bg-[#6EE7B7] mt-2" />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          {['98%', '450+', '4.9★'].map((stat) => (
            <div key={stat} className="bg-[#1A1A2E] rounded-xl p-3 text-center">
              <p className="text-[#6EE7B7] font-bold text-lg">{stat}</p>
              <div className="h-2 w-3/4 mx-auto mt-1 rounded bg-white/10" />
            </div>
          ))}
        </div>

        {/* Card row */}
        <div className="grid grid-cols-2 gap-3">
          {[1, 2].map((i) => (
            <div key={i} className="bg-[#1A1A2E] rounded-xl p-3 space-y-2">
              <div className="h-16 rounded-lg bg-white/5" />
              <div className="h-3 w-2/3 rounded bg-white/15" />
              <div className="h-2 w-full rounded bg-white/8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0A] flex items-center overflow-hidden px-6 py-20">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#6EE7B7]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#6EE7B7]/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          <motion.div variants={item}>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-[#6EE7B7]/40 text-[#6EE7B7] bg-[#6EE7B7]/10">
              London Clinic Growth
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight text-white"
          >
            Your Clinic Deserves{' '}
            <span className="text-[#6EE7B7]">Patients,</span>
            <br />
            Not Just Visitors.
          </motion.h1>

          <motion.p variants={item} className="text-lg text-white/60 max-w-md leading-relaxed">
            We build conversion-focused websites and automated lead systems that turn clicks into
            booked consultations — for aesthetic, dental and hair transplant clinics across London.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
            <Button
              size="lg"
              className="bg-[#6EE7B7] text-[#0A0A0A] hover:bg-[#5DD6A6] font-semibold px-7 gap-2"
              onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Your Growth Audit
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 gap-2"
              asChild
            >
              <a href="https://wa.me/447000000000" target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4 text-[#6EE7B7]" />
                Chat on WhatsApp
              </a>
            </Button>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-6 pt-2">
            {[
              { value: '120+', label: 'Clinics Served' },
              { value: '3.8×', label: 'Avg. Lead Increase' },
              { value: '48h', label: 'Go-Live Time' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold text-[#6EE7B7]">{value}</p>
                <p className="text-xs text-white/40 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — browser mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <BrowserMockup />
        </motion.div>
      </div>
    </section>
  )
}
