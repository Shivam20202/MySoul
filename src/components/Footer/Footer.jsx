import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Send,
  Loader2,
  CheckCircle2,
} from 'lucide-react'

import logo from '../../assets/logo/mysoul_logo_optimized.png'


/* ─────────────────────────────────────────────
   Footer Navigation
───────────────────────────────────────────── */

const QUICK_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Services', path: '/services' },
  { name: 'Blog', path: '/blog' },
]

const STORE_LINKS = [
  { name: 'Gemstones', path: '/store?category=Gemstones' },
  { name: 'Rudraksha', path: '/store?category=Rudraksha' },
  { name: 'Bracelets', path: '/store?category=Bracelets' },
  { name: 'Crystal Trees', path: '/store?category=Crystal%20Trees' },
]

const COURSE_LINKS = [
  { name: 'Astrology Foundation', path: '/courses' },
  { name: 'Numerology Masterclass', path: '/courses' },
  { name: 'Meditation Course', path: '/courses' },
  { name: 'Manifestation Mastery', path: '/courses' },
]

const REPORT_LINKS = [
  { name: 'Kundli Report', path: '/reports' },
  { name: 'Career Report', path: '/reports' },
  { name: 'Marriage Report', path: '/reports' },
  { name: 'Health Report', path: '/reports' },
]

const SOCIALS = [
  {
    icon: Facebook,
    href: 'https://facebook.com',
    label: 'Facebook',
  },
  {
    icon: Instagram,
    href: 'https://instagram.com',
    label: 'Instagram',
  },
  {
    icon: Youtube,
    href: 'https://youtube.com',
    label: 'YouTube',
  },
  {
    icon: Twitter,
    href: 'https://twitter.com',
    label: 'Twitter',
  },
]

const LEGAL_LINKS = [
  {
    name: 'Privacy Policy',
    path: '/privacy-policy',
  },
  {
    name: 'Terms & Conditions',
    path: '/terms',
  },
  {
    name: 'Refund Policy',
    path: '/refund-policy',
  },
]


/* ─────────────────────────────────────────────
   Reusable Link Column
───────────────────────────────────────────── */

function LinkColumn({ title, links }) {
  return (
    <div className="flex min-w-0 flex-col">

      <h3
        className="
          mb-3

          font-playfair
          text-sm
          font-bold
          leading-tight

          text-white

          sm:mb-3.5
        "
      >
        {title}
      </h3>

      <div className="flex flex-col gap-2">

        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="
              w-fit
              max-w-full

              cursor-pointer

              font-poppins
              text-[12px]
              leading-5

              text-white/60

              transition-all
              duration-300

              hover:translate-x-1
              hover:text-[#DDA945]

              sm:text-[13px]

              lg:text-sm
            "
          >
            {link.name}
          </Link>
        ))}

      </div>

    </div>
  )
}


/* ─────────────────────────────────────────────
   Contact Column
───────────────────────────────────────────── */

function ContactColumn() {
  return (
    <div className="flex min-w-0 flex-col">

      <h3
        className="
          mb-3

          font-playfair
          text-sm
          font-bold
          leading-tight

          text-white

          sm:mb-3.5
        "
      >
        Contact
      </h3>

      <div className="flex flex-col gap-2.5">

        {/* Email */}

        <a
          href="mailto:hello@mysoulschool.com"
          className="
            flex
            min-w-0
            items-start
            gap-2

            font-poppins
            text-[12px]
            leading-5

            text-white/60

            transition-colors
            duration-300

            hover:text-[#DDA945]

            sm:text-[13px]

            lg:text-sm
          "
        >
          <Mail
            className="
              mt-0.5
              h-3.5
              w-3.5
              shrink-0

              sm:h-4
              sm:w-4
            "
            strokeWidth={1.6}
          />

          <span className="break-all">
            hello@mysoulschool.com
          </span>
        </a>


        {/* Phone */}

        <a
          href="tel:+911234567890"
          className="
            flex
            items-center
            gap-2

            font-poppins
            text-[12px]
            leading-5

            text-white/60

            transition-colors
            duration-300

            hover:text-[#DDA945]

            sm:text-[13px]

            lg:text-sm
          "
        >
          <Phone
            className="
              h-3.5
              w-3.5
              shrink-0

              sm:h-4
              sm:w-4
            "
            strokeWidth={1.6}
          />

          <span>
            +91 12345 67890
          </span>
        </a>


        {/* Address */}

        <div
          className="
            flex
            items-start
            gap-2

            font-poppins
            text-[12px]
            leading-5

            text-white/60

            sm:text-[13px]

            lg:text-sm
          "
        >
          <MapPin
            className="
              mt-0.5
              h-3.5
              w-3.5
              shrink-0

              sm:h-4
              sm:w-4
            "
            strokeWidth={1.6}
          />

          <span>
            Connaught Place,
            <br />
            New Delhi, India
          </span>
        </div>

      </div>

    </div>
  )
}


/* ─────────────────────────────────────────────
   Footer
───────────────────────────────────────────── */

export default function Footer() {

  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  // idle | loading | success

  const handleSubscribe = (e) => {
    e.preventDefault()

    if (!email) return

    setStatus('loading')

    // Replace this with your newsletter API later.
    setTimeout(() => {

      setStatus('success')
      setEmail('')

      setTimeout(() => {
        setStatus('idle')
      }, 3500)

    }, 1500)
  }


  return (
    <footer
      className="
        relative
        overflow-hidden

        bg-[#442519]

        text-white
      "
    >

      {/* ─────────────────────────────────────
          Decorative top line
      ───────────────────────────────────── */}

      <div
        className="
          h-px
          w-full

          bg-gradient-to-r
          from-transparent
          via-[#C98A3D]/60
          to-transparent
        "
      />


      {/* ─────────────────────────────────────
          Background glow
      ───────────────────────────────────── */}

      <div
        className="
          pointer-events-none
          absolute

          left-1/2
          top-0

          h-[300px]
          w-[700px]

          -translate-x-1/2

          rounded-full

          bg-[#C96B1A]/[0.06]

          blur-[100px]
        "
      />


      {/* ═══════════════════════════════════════
          NEWSLETTER
      ═══════════════════════════════════════ */}

      <div
        className="
          relative

          border-b
          border-[#C98A3D]/15
        "
      >

        <div
          className="
            mx-auto

            flex
            max-w-7xl

            flex-col
            items-center
            justify-between

            gap-6

            px-5
            py-8

            sm:py-10

            md:flex-row
            md:gap-8
            md:py-11

            lg:px-8
          "
        >

          {/* Newsletter content */}

          <div
            className="
              text-center

              md:text-left
            "
          >

            <h3
              className="
                font-playfair

                text-xl
                font-bold
                leading-tight

                text-white

                sm:text-2xl
              "
            >
              Join Our Spiritual Newsletter
            </h3>

            <p
              className="
                mt-1.5

                font-poppins

                text-xs
                leading-5

                text-white/60

                sm:text-sm
              "
            >
              Weekly insights, cosmic updates, and exclusive
              offers — straight to your inbox.
            </p>

          </div>


          {/* Newsletter form */}

          <form
            onSubmit={handleSubscribe}
            className="
              flex
              w-full
              max-w-md

              gap-2
            "
          >

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              aria-label="Email address for newsletter"
              className="
                min-w-0
                flex-1

                rounded-full

                border
                border-[#C98A3D]/25

                bg-white/[0.07]

                px-5
                py-3

                font-poppins
                text-sm

                text-white

                placeholder:text-white/40

                outline-none

                transition-all
                duration-300

                focus:border-[#DDA945]/60
                focus:bg-white/[0.10]
                focus:ring-2
                focus:ring-[#DDA945]/10
              "
            />

            <button
              type="submit"
              disabled={status === 'loading'}
              aria-label="Subscribe to newsletter"
              className="
                flex

                h-[46px]
                w-[54px]

                shrink-0

                cursor-pointer

                items-center
                justify-center

                rounded-full

                bg-gradient-to-br
                from-[#D98A22]
                to-[#C65D0D]

                text-white

                shadow-[0_8px_22px_rgba(201,105,20,0.20)]

                transition-all
                duration-300

                hover:-translate-y-0.5
                hover:from-[#E39A35]
                hover:to-[#D26915]

                hover:shadow-[0_12px_28px_rgba(201,105,20,0.30)]

                disabled:cursor-not-allowed
                disabled:opacity-70
              "
            >

              {status === 'loading' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : status === 'success' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Send className="h-4 w-4" />
              )}

            </button>

          </form>

        </div>

      </div>


      {/* ═══════════════════════════════════════
          MAIN FOOTER
      ═══════════════════════════════════════ */}

      <div
        className="
          relative

          mx-auto

          max-w-7xl

          px-5

          py-9

          sm:py-11

          md:px-12
          md:py-13

          lg:px-8
          lg:py-14
        "
      >

        <div
          className="
            grid

            grid-cols-2

            gap-x-7
            gap-y-8

            sm:gap-x-10
            sm:gap-y-9

            md:gap-x-12
            md:gap-y-10

            lg:grid-cols-5
            lg:grid-rows-2
            lg:gap-x-10
            lg:gap-y-8
          "
        >

          {/* ═══════════════════════════════════
              BRAND

              Desktop:
              Columns 1–2
              Rows 1–2
          ═══════════════════════════════════ */}

          <div
            className="
              col-span-2

              flex
              flex-col

              items-center
              text-center

              sm:items-start
              sm:text-left

              lg:col-span-2
              lg:row-span-2
              lg:col-start-1
              lg:row-start-1
            "
          >

            {/* Logo */}

            <div
              className="
                flex

                h-[70px]
                w-[180px]

                items-center
                justify-center

                sm:h-[76px]
                sm:w-[200px]

                md:h-[82px]
                md:w-[210px]

                lg:h-[88px]
                lg:w-[225px]
              "
            >

              <img
                src={logo}
                alt="MySoul School — Lifestyle, Spirituality & Transformation"
                className="
                  block

                  h-auto
                  w-auto

                  max-h-[70px]
                  max-w-[180px]

                  object-contain

                  scale-[1.22]

                  origin-center

                  sm:max-h-[76px]
                  sm:max-w-[200px]
                  sm:scale-[1.25]

                  md:max-h-[82px]
                  md:max-w-[210px]
                  md:scale-[1.28]

                  lg:max-h-[88px]
                  lg:max-w-[225px]
                  lg:scale-[1.3]
                "
              />

            </div>


            {/* Description */}

            <p
              className="
                mt-1

                max-w-sm

                font-poppins

                text-[12px]
                leading-5

                text-white/60

                sm:text-[13px]
                sm:leading-[1.55]

                md:text-sm
                md:leading-6

                lg:mt-2
              "
            >
              MySoul School is India&apos;s trusted platform
              for Vedic astrology, spiritual courses, premium
              reports, and authentic spiritual products.
            </p>


            {/* Social icons */}

            <div
              className="
                mt-4

                flex
                gap-2

                sm:mt-5
                sm:gap-2.5
              "
            >

              {SOCIALS.map(
                ({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="
                      flex

                      h-9
                      w-9

                      cursor-pointer

                      items-center
                      justify-center

                      rounded-full

                      border
                      border-[#C98A3D]/20

                      bg-white/[0.06]

                      transition-all
                      duration-300

                      hover:-translate-y-1
                      hover:border-[#DDA945]/50
                      hover:bg-[#DDA945]/15
                      hover:shadow-[0_8px_20px_rgba(221,169,69,0.12)]

                      sm:h-10
                      sm:w-10
                    "
                  >

                    <Icon
                      className="
                        h-3.5
                        w-3.5

                        text-white/65

                        transition-colors
                        duration-300

                        sm:h-4
                        sm:w-4
                      "
                      strokeWidth={1.8}
                    />

                  </a>
                )
              )}

            </div>

          </div>


          {/* ═══════════════════════════════════
              QUICK LINKS

              Desktop:
              Column 3 / Row 1
          ═══════════════════════════════════ */}

          <div
            className="
              col-span-1

              lg:col-start-3
              lg:row-start-1
            "
          >

            <LinkColumn
              title="Quick Links"
              links={QUICK_LINKS}
            />

          </div>


          {/* ═══════════════════════════════════
              STORE

              Desktop:
              Column 4 / Row 1
          ═══════════════════════════════════ */}

          <div
            className="
              col-span-1

              lg:col-start-4
              lg:row-start-1
            "
          >

            <LinkColumn
              title="Store"
              links={STORE_LINKS}
            />

          </div>


          {/* ═══════════════════════════════════
              COURSES

              Desktop:
              Column 5 / Row 1
          ═══════════════════════════════════ */}

          <div
            className="
              col-span-1

              lg:col-start-5
              lg:row-start-1
            "
          >

            <LinkColumn
              title="Courses"
              links={COURSE_LINKS}
            />

          </div>


          {/* ═══════════════════════════════════
              REPORTS

              Desktop:
              Column 3 / Row 2

              This is the important fix.
          ═══════════════════════════════════ */}

          <div
            className="
              col-span-1

              lg:col-start-3
              lg:row-start-2
            "
          >

            <LinkColumn
              title="Reports"
              links={REPORT_LINKS}
            />

          </div>


          {/* ═══════════════════════════════════
              CONTACT

              Desktop:
              Columns 4–5 / Row 2
          ═══════════════════════════════════ */}

          <div
            className="
              col-span-2

              lg:col-span-2
              lg:col-start-4
              lg:row-start-2
            "
          >

            <ContactColumn />

          </div>

        </div>

      </div>


      {/* ═══════════════════════════════════════
          BOTTOM BAR
      ═══════════════════════════════════════ */}

      <div
        className="
          border-t
          border-[#C98A3D]/15
        "
      >

        <div
          className="
            mx-auto

            flex
            max-w-7xl

            flex-col
            items-center
            justify-between

            gap-3

            px-5
            py-4

            sm:flex-row
            sm:gap-4
            sm:py-5

            lg:px-8
          "
        >

          {/* Copyright */}

          <p
            className="
              font-poppins

              text-[10px]

              text-white/45

              sm:text-xs
            "
          >
            © {new Date().getFullYear()} MySoul School.
            All rights reserved.
          </p>


          {/* Legal */}

          <div
            className="
              flex
              flex-wrap

              items-center
              justify-center

              gap-x-4
              gap-y-1.5

              sm:gap-x-5
            "
          >

            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="
                  cursor-pointer

                  font-poppins

                  text-[10px]

                  text-white/45

                  transition-colors
                  duration-300

                  hover:text-[#DDA945]

                  sm:text-xs
                "
              >
                {link.name}
              </Link>
            ))}

          </div>

        </div>

      </div>

    </footer>
  )
}