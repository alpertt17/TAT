'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  clinic: z.string().min(2, 'Please enter your clinic name'),
  phone: z
    .string()
    .min(7, 'Please enter a valid WhatsApp number')
    .regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number'),
  service: z.enum(['Aesthetic', 'Dental', 'Hair', 'Other'], {
    error: 'Please select a service',
  }),
  message: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export default function LeadForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const serviceValue = watch('service')

  async function onSubmit(data: FormValues) {
    setStatus('loading')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (hasError: boolean) =>
    cn(
      'bg-[#111111] border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#6EE7B7] focus-visible:border-[#6EE7B7]/50',
      hasError && 'border-red-500/60'
    )

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <CheckCircle2 className="h-14 w-14 text-[#6EE7B7]" />
        <h3 className="text-2xl font-bold text-white">We&apos;ll be in touch within 2 hours!</h3>
        <p className="text-white/50 max-w-xs">
          Check your WhatsApp — our team will send you the first steps for your growth audit.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-white/70">Full Name</label>
        <Input
          placeholder="Dr. Sarah Ahmed"
          className={fieldClass(!!errors.name)}
          {...register('name')}
        />
        {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
      </div>

      {/* Clinic */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-white/70">Clinic Name</label>
        <Input
          placeholder="Luxe Aesthetics London"
          className={fieldClass(!!errors.clinic)}
          {...register('clinic')}
        />
        {errors.clinic && <p className="text-xs text-red-400">{errors.clinic.message}</p>}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-white/70">WhatsApp Number</label>
        <Input
          type="tel"
          placeholder="+44 7700 000000"
          className={fieldClass(!!errors.phone)}
          {...register('phone')}
        />
        {errors.phone && <p className="text-xs text-red-400">{errors.phone.message}</p>}
      </div>

      {/* Service */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-white/70">Clinic Type</label>
        <Select
          value={serviceValue}
          onValueChange={(val) => setValue('service', val as FormValues['service'], { shouldValidate: true })}
        >
          <SelectTrigger className={fieldClass(!!errors.service)}>
            <SelectValue placeholder="Select your specialty…" />
          </SelectTrigger>
          <SelectContent className="bg-[#111111] border-white/10 text-white">
            {(['Aesthetic', 'Dental', 'Hair', 'Other'] as const).map((s) => (
              <SelectItem key={s} value={s} className="focus:bg-[#6EE7B7]/10 focus:text-white">
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && <p className="text-xs text-red-400">{errors.service.message}</p>}
      </div>

      {/* Optional message */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-white/70">
          Anything else? <span className="text-white/30">(optional)</span>
        </label>
        <Textarea
          placeholder="Current monthly patient enquiries, biggest challenge…"
          rows={3}
          className={fieldClass(false)}
          {...register('message')}
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-400 text-center">
          Something went wrong — please try again or WhatsApp us directly.
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === 'loading'}
        className="w-full bg-[#6EE7B7] text-[#0A0A0A] hover:bg-[#5DD6A6] font-semibold disabled:opacity-70"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          'Get My Free Growth Audit'
        )}
      </Button>

      <p className="text-center text-xs text-white/30">
        No spam. No commitment. Just a straight conversation about your clinic.
      </p>
    </form>
  )
}
