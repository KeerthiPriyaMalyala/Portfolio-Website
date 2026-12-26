







import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'

const env = import.meta.env

export default function Contact() {
  const [status, setStatus] = useState('')

  const send = async (e) => {
    e.preventDefault()

    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form))

    if (Object.values(d).some((v) => !String(v).trim())) {
      setStatus('Please fill in all three fields.')
      return
    }

    setStatus('Sending...')

    try {
      await emailjs.send(
        env.VITE_EMAILJS_SERVICE_ID,
        env.VITE_EMAILJS_TEMPLATE_ID,
        d,
        {
          publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      form.reset()
      setStatus('Your message has been sent successfully!')
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus(`Message not sent. Please email ${profile.email} directly.`)
    }
  }

  const field =
    'mt-2 w-full rounded-xl border border-white/70 bg-black px-4 py-3.5 text-white placeholder:text-white/35 outline-none transition-all duration-300 hover:border-[#D71920] focus:border-[#D71920] focus:ring-1 focus:ring-[#D71920]'

  return (
    <section
      id="contact"
      className="sec grid gap-12 bg-black py-20 text-white md:grid-cols-2 md:gap-16"
    >
      {/* LEFT SIDE */}
      <div className="flex min-w-0 flex-col justify-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D71920]">
          GET IN TOUCH
        </p>

        <h2 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
          Contact <span className="text-[#D71920]">Us.</span>
        </h2>

        <p className="mt-5 max-w-md text-sm leading-7 text-white/65 sm:text-base">
          Have an idea or an opportunity ?
          I'd love to hear from you. Let's connect!
        </p>

        {/* EMAIL */}
        <a
          href={`mailto:${profile.email}`}
          className="group mt-10 flex w-fit max-w-full items-center gap-4 rounded-xl border border-white/50 p-4 transition-all duration-300 hover:border-[#D71920]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/40 text-[#D71920] transition-colors group-hover:border-[#D71920]">
            <Mail size={20} />
          </span>

          <span className="min-w-0">
            <span className="block text-xs text-white/45">
              Email me at
            </span>
            <span className="mt-1 block break-all text-sm text-white">
              {profile.email}
            </span>
          </span>

          <ArrowUpRight
            size={18}
            className="ml-2 shrink-0 text-white/50 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D71920]"
          />
        </a>

        {/* SOCIAL LINKS */}
        <div className="mt-8">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/45">
            FIND ME ON
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm text-white transition-all duration-300 hover:border-[#D71920] hover:text-[#D71920]"
            >
              <Github size={18} />
              GitHub
              <ArrowUpRight size={14} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm text-white transition-all duration-300 hover:border-[#D71920] hover:text-[#D71920]"
            >
              <Linkedin size={18} />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - CONTACT FORM */}
      <div className="rounded-2xl border border-white/40 bg-[#0A0A0A] p-6 sm:p-8">
        <div className="mb-7">
          <h3 className="font-serif text-2xl font-semibold text-white">
            Send a Message
          </h3>

          <p className="mt-2 text-sm text-white/50">
            Fill in the details below and I'll get back to you.
          </p>
        </div>

        <form onSubmit={send} className="space-y-5">
          <label className="block text-sm font-medium text-white">
            Your Name
            <input
              required
              name="from_name"
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              className={field}
            />
          </label>

          <label className="block text-sm font-medium text-white">
            Your Email
            <input
              required
              name="from_email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              className={field}
            />
          </label>

          <label className="block text-sm font-medium text-white">
            Your Message
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Write your message here..."
              className={`${field} resize-y`}
            />
          </label>

          <button
            type="submit"
            disabled={status === 'Sending...'}
            className="w-full rounded-xl border border-white bg-black px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D71920] hover:bg-[#D71920] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === 'Sending...' ? 'Sending...' : 'Send Message ↗'}
          </button>

          {status && (
            <p
              role="status"
              aria-live="polite"
              className={`text-sm ${
                status.includes('successfully')
                  ? 'text-green-400'
                  : status === 'Sending...'
                    ? 'text-white/60'
                    : 'text-[#D71920]'
              }`}
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
