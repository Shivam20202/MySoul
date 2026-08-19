import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import mysoulLogo from '../../assets/logo/mysoul_logo_2 copy.png'

/* =========================================================
   NAVIGATION
========================================================= */

const navItems = [
  {
    name: 'Home',
    path: '/',
    section: 'home',
  },
  {
    name: 'Courses',
    path: '/#courses',
    section: 'courses',
  },
  {
    name: 'Reports',
    path: '/reports',
  },
  {
    name: 'About',
    path: '/#creator',
    section: 'creator',
  },
  {
    name: 'Contact',
    path: '/contact',
  },
]

const navTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
}

/* =========================================================
   CTA BUTTON
========================================================= */

function CTAButton({
  children = 'Book Consultation',
  onClick,
  className = '',
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      className={`
        astro-cta
        group
        relative
        inline-flex
        min-h-[44px]
        items-center
        justify-center
        gap-2
        overflow-hidden
        rounded-none
        border
        border-[#F3C66C]/35
        bg-gradient-to-r
        from-[#A94F05]
        via-[#C8640B]
        to-[#D96D13]
        px-6
        font-poppins
        text-[11px]
        font-semibold
        uppercase
        tracking-[0.12em]
        text-white
        transition-all
        duration-300
        hover:border-[#F3C66C]/65
        hover:from-[#B65A07]
        hover:via-[#D06A0D]
        hover:to-[#E27618]
        ${className}
      `}
    >
      {/* ===================================================
          SUBTLE INNER BORDER
      =================================================== */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[2px]
          rounded-[5px]
          border
          border-white/10
        "
      />

      {/* ===================================================
          PREMIUM SHINE
      =================================================== */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
      >
        <span
          className="
            absolute
            top-0
            -left-[120%]
            h-full
            w-[45%]
            -skew-x-[22deg]
            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
            transition-all
            duration-700
            group-hover:left-[140%]
          "
        />
      </span>


      <span className="relative z-10">
        {children}
      </span>
    </motion.button>
  )
}

/* =========================================================
   NAVBAR
========================================================= */

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [navbarVisible, setNavbarVisible] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)

  /*
    IMPORTANT:
    This state controls which homepage section is active
    while the user manually scrolls.
  */
  const [activeSection, setActiveSection] = useState('home')

  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  const location = useLocation()
  const navigate = useNavigate()

  /* =======================================================
     SCROLL DIRECTION
  ======================================================= */

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          /* -------------------------------
             Background state
          -------------------------------- */

          setScrolled(currentScrollY > 35)

          /* -------------------------------
             Navbar visibility
          -------------------------------- */

          if (currentScrollY <= 20) {
            setNavbarVisible(true)
          } else if (
            currentScrollY < lastScrollY.current
          ) {
            // Scrolling UP
            setNavbarVisible(true)
          } else if (
            currentScrollY > lastScrollY.current &&
            currentScrollY > 100 &&
            !drawerOpen
          ) {
            // Scrolling DOWN
            setNavbarVisible(false)
          }

          lastScrollY.current = currentScrollY
          ticking.current = false
        })

        ticking.current = true
      }
    }

    lastScrollY.current = window.scrollY

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    )

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      )
    }
  }, [drawerOpen])

  /* =======================================================
     ACTIVE NAV SECTION ON MANUAL SCROLL
  ======================================================= */

  useEffect(() => {
    /*
      Only run section detection on homepage.
      Reports and Contact are normal routes.
    */
    if (location.pathname !== '/') {
      return
    }

    const updateActiveSection = () => {
      /*
        Offset accounts for the fixed navbar.

        Example:
        If Courses starts at 700px and the user reaches
        560px, Courses can already become active.
      */
      const scrollPosition =
        window.scrollY + 140

      const sections = navItems
        .filter((item) => item.section)
        .map((item) => {
          /*
            Home represents the top of the page.
          */
          if (item.section === 'home') {
            return {
              id: 'home',
              top: 0,
            }
          }

          const element =
            document.getElementById(
              item.section
            )

          /*
            getBoundingClientRect() is more reliable than
            offsetTop when sections are inside different
            containers.
          */
          const top = element
            ? element.getBoundingClientRect().top +
              window.scrollY
            : Infinity

          return {
            id: item.section,
            top,
          }
        })
        .sort((a, b) => a.top - b.top)

      /*
        Home is the default.
      */
      let currentSection = 'home'

      /*
        Find the last section whose top has been crossed.
      */
      for (const section of sections) {
        if (
          scrollPosition >= section.top
        ) {
          currentSection = section.id
        }
      }

      setActiveSection(currentSection)
    }

    /*
      Run immediately when page loads.
    */
    updateActiveSection()

    /*
      Update while manually scrolling.
    */
    window.addEventListener(
      'scroll',
      updateActiveSection,
      { passive: true }
    )

    /*
      Recalculate if screen size changes.
    */
    window.addEventListener(
      'resize',
      updateActiveSection
    )

    return () => {
      window.removeEventListener(
        'scroll',
        updateActiveSection
      )

      window.removeEventListener(
        'resize',
        updateActiveSection
      )
    }
  }, [location.pathname])

  /* =======================================================
     RESET ACTIVE SECTION ON NON-HOMEPAGE ROUTES
  ======================================================= */

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(null)
    }
  }, [location.pathname])

  /* =======================================================
     BODY SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  /* =======================================================
     ESCAPE KEY
  ======================================================= */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
      }
    }

    if (drawerOpen) {
      document.addEventListener(
        'keydown',
        handleEscape
      )
    }

    return () => {
      document.removeEventListener(
        'keydown',
        handleEscape
      )
    }
  }, [drawerOpen])

  /* =======================================================
     HANDLE HASH SCROLL AFTER NAVIGATION
  ======================================================= */

  useEffect(() => {
    if (
      location.pathname === '/' &&
      location.hash
    ) {
      const sectionId =
        location.hash.replace('#', '')

      const timer = setTimeout(() => {
        const element =
          document.getElementById(sectionId)

        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
        }
      }, 80)

      return () => clearTimeout(timer)
    }
  }, [
    location.pathname,
    location.hash,
  ])

  /* =======================================================
     SECTION NAVIGATION
  ======================================================= */

  const goToSection = (
    section,
    fallbackPath = '/'
  ) => {
    setDrawerOpen(false)

    /* ---------------------------------
       Already on homepage
    ---------------------------------- */

    if (location.pathname === '/') {
      if (section === 'home') {
        navigate('/')

        /*
          Immediately make Home active.
        */
        setActiveSection('home')

        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })

        return
      }

      /*
        Update URL hash.

        The hash-scroll effect above will handle
        the actual scrolling.
      */
      navigate(`/#${section}`)

      /*
        Set active section immediately so the
        color changes without waiting for scroll.
      */
      setActiveSection(section)

      return
    }

    /* ---------------------------------
       Coming from another page
    ---------------------------------- */

    if (section) {
      navigate(`/#${section}`)

      /*
        When arriving at homepage with a hash,
        the hash effect will scroll to the section.
      */
      setActiveSection(section)

      return
    }

    navigate(fallbackPath)
  }

  /* =======================================================
     NAV ITEM CLICK
  ======================================================= */

  const handleNavClick = (
    event,
    item
  ) => {
    if (item.section) {
      event.preventDefault()

      goToSection(
        item.section,
        item.path
      )

      return
    }

    setDrawerOpen(false)
  }

  /* =======================================================
     LOGO CLICK
  ======================================================= */

  const handleLogoClick = (event) => {
    /*
      Prevent default only when this function is
      triggered by an actual event.
    */
    if (event?.preventDefault) {
      event.preventDefault()
    }

    goToSection('home')
  }

  /* =======================================================
     ACTIVE STATE
  ======================================================= */

  const isActive = (item) => {
    /*
      Homepage sections:
      Home
      Courses
      About
    */
    if (
      item.section &&
      location.pathname === '/'
    ) {
      return (
        activeSection === item.section
      )
    }

    /*
      Normal pages:
      Reports -> /reports
      Contact -> /contact
    */
    return (
      location.pathname === item.path
    )
  }

  /* =======================================================
     BOOK CONSULTATION
  ======================================================= */

  const handleConsultation = () => {
    setDrawerOpen(false)

    if (location.pathname === '/') {
      const contactSection =
        document.getElementById('contact')

      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })

        return
      }
    }

    navigate('/contact')
  }

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <>
      {/* ===================================================
          NAVBAR
      ==================================================== */}

      <header
        className={`
          fixed
          inset-x-0
          top-0
          z-50
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            navbarVisible
              ? 'translate-y-0'
              : '-translate-y-full'
          }
        `}
      >
        <nav
          className={`
            relative
            mx-auto
            flex
            h-[68px]
            w-full
            items-center
            justify-between
            px-5
            transition-all
            duration-500
            sm:h-[74px]
            sm:px-8
            lg:h-[84px]
            lg:px-10
            xl:px-14

            ${
              scrolled
                ? `
                  border-b
                  border-[#C98A3D]/20
                  bg-[#281302]/95
                  backdrop-blur-xl
                  shadow-[0_8px_24px_rgba(63,35,24,0.10)]
                `
                : `
                  bg-transparent
                `
            }
          `}
        >

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <div
            className="
              hidden
              items-center
              lg:flex
              lg:flex-1
            "
          >

            {/* =================================================
                LEFT NAV ITEMS

                All nav items are vertically centered with
                the logo and CTA.
            ================================================== */}

            <ul
              className="
                absolute
                left-8
                top-1/2
                flex
                -translate-y-1/2
                items-center
                gap-7
                xl:left-10
                xl:gap-9
              "
            >
              {navItems.map((item) => {
                const active =
                  isActive(item)

                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={(event) =>
                        handleNavClick(
                          event,
                          item
                        )
                      }
                      className={`
                        group
                        relative
                        inline-flex
                        items-center
                        font-poppins
                        text-[11px]
                        font-semibold
                        uppercase
                        tracking-[0.16em]
                        transition-all
                        duration-300
                        ease-out
                        xl:text-[12px]

                        ${
                          active
                            ? 'text-[#C7771A]'
                            : scrolled
                              ? `
                                text-[#68452F]/75
                                hover:text-[#A95508]
                              `
                              : `
                                text-[#E8B78E]/80
                                hover:text-[#F3C99F]
                              `
                        }
                      `}
                    >
                      <span
                        className="
                          transition-all
                          duration-300
                          ease-out
                          group-hover:-translate-y-[1px]
                          group-hover:opacity-90
                        "
                      >
                        {item.name}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* =================================================
                CENTER LOGO
            ================================================== */}

            <button
              type="button"
              onClick={handleLogoClick}
              aria-label="MySoul School home"
              className="
                absolute
                left-1/2
                top-1/2
                z-10
                -translate-x-1/2
                -translate-y-1/2
                cursor-pointer
              "
            >
              <img
                src={mysoulLogo}
                alt="MySoul School"
                className="
                  h-[56px]
                  w-auto
                  object-contain
                  transition-transform
                  duration-300
                  hover:scale-[1.025]
                  xl:h-[95px]
                "
              />
            </button>

            {/* =================================================
                RIGHT CTA
            ================================================== */}

          <CTAButton
  onClick={handleConsultation}
  className="
    ml-auto
    min-h-[38px]
    cursor-pointer
    px-4
    text-[8px]
    xl:min-h-[42px]
    xl:px-4
    xl:text-[10px]
  "
>
  Book Consultation
</CTAButton>

          </div>

          {/* =================================================
              MOBILE LEFT MENU BUTTON
          ================================================== */}

          <motion.button
            type="button"
            whileTap={{
              scale: 0.92,
            }}
            onClick={() =>
              setDrawerOpen(
                (previous) => !previous
              )
            }
            className={`
              relative
              z-20
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-md
              border
              transition-colors
              duration-300
              lg:hidden

              ${
                scrolled
                  ? `
                    border-[#C98A3D]/25
                    text-[#A95508]
                    hover:bg-[#C98A3D]/10
                  `
                  : `
                    border-transparent
                    text-[#A95508]
                    hover:bg-[#A95508]/5
                  `
              }
            `}
            aria-label={
              drawerOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={drawerOpen}
          >

            {/* Three lines -> X */}

            <span
              className={`
                absolute
                h-[1.5px]
                w-[20px]
                rounded-full
                bg-current
                transition-all
                duration-300

                ${
                  drawerOpen
                    ? 'rotate-45'
                    : '-translate-y-[6px]'
                }
              `}
            />

            <span
              className={`
                absolute
                h-[1.5px]
                w-[20px]
                rounded-full
                bg-current
                transition-all
                duration-300

                ${
                  drawerOpen
                    ? 'opacity-0'
                    : 'opacity-100'
                }
              `}
            />

            <span
              className={`
                absolute
                h-[1.5px]
                w-[20px]
                rounded-full
                bg-current
                transition-all
                duration-300

                ${
                  drawerOpen
                    ? '-rotate-45'
                    : 'translate-y-[6px]'
                }
              `}
            />

          </motion.button>

          {/* =================================================
              MOBILE CENTER LOGO
          ================================================== */}

          <button
            type="button"
            onClick={handleLogoClick}
            aria-label="MySoul School home"
            className="
              absolute
              left-1/2
              z-10
              -translate-x-1/2
              lg:hidden
            "
          >
            <img
              src={mysoulLogo}
              alt="MySoul School"
              className="
                h-[54px]
                w-auto
                object-contain
                transition-transform
                duration-300
                hover:scale-[1.025]
                sm:h-[58px]
              "
            />
          </button>

          {/* =================================================
              MOBILE RIGHT-SIDE SPACER
          ================================================== */}

          <div
            aria-hidden="true"
            className="
              h-11
              w-11
              lg:hidden
            "
          />

        </nav>
      </header>

      {/* =====================================================
          MOBILE DRAWER
      ====================================================== */}

      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* =================================================
                BACKDROP
            ================================================== */}

            <motion.button
              type="button"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={navTransition}
              onClick={() =>
                setDrawerOpen(false)
              }
              className="
                fixed
                inset-0
                z-[60]
                cursor-default
                bg-[#32190D]/65
                backdrop-blur-[3px]
                lg:hidden
              "
              aria-label="Close navigation menu"
            />

            {/* =================================================
                DRAWER
            ================================================== */}

            <motion.aside
              initial={{
                x: '100%',
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: '100%',
              }}
              transition={navTransition}
              className="
                fixed
                inset-y-0
                right-0
                z-[61]
                flex
                w-full
                flex-col
                overflow-hidden
                border-l
                border-[#C98A3D]/25
                bg-gradient-to-b
                from-[#FFF9F0]
                via-[#F8EBD9]
                to-[#F3DFC4]
                px-6
                pb-6
                pt-4
                sm:max-w-[470px]
                sm:px-9
                lg:hidden
              "
              aria-label="Mobile navigation"
            >

              {/* =================================================
                  ASTRO BACKGROUND
              ================================================== */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  overflow-hidden
                "
              >

                {/* Top-right orbit */}

                <div
                  className="
                    absolute
                    -right-24
                    -top-24
                    h-[330px]
                    w-[330px]
                    rounded-full
                    border
                    border-[#C98A3D]/10
                  "
                />

                <div
                  className="
                    absolute
                    -right-2
                    -top-2
                    h-[210px]
                    w-[210px]
                    rounded-full
                    border
                    border-[#C98A3D]/10
                  "
                />

                {/* Bottom-left orbit */}

                <div
                  className="
                    absolute
                    -bottom-36
                    -left-32
                    h-[350px]
                    w-[350px]
                    rounded-full
                    border
                    border-[#C98A3D]/10
                  "
                />

                <div
                  className="
                    absolute
                    bottom-[-80px]
                    left-[-40px]
                    h-[230px]
                    w-[230px]
                    rounded-full
                    border
                    border-[#C98A3D]/10
                  "
                />

                {/* Subtle warm center */}

                <div
                  className="
                    absolute
                    left-1/2
                    top-1/2
                    h-[300px]
                    w-[300px]
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-[#D47A1B]/[0.035]
                  "
                />

              </div>

              {/* =================================================
                  DRAWER HEADER
              ================================================== */}

              <div
                className="
                  relative
                  z-10
                  flex
                  h-[64px]
                  shrink-0
                  items-center
                  justify-between
                  border-b
                  border-[#B96819]/20
                "
              >

                <button
                  type="button"
                  onClick={handleLogoClick}
                  aria-label="MySoul School home"
                >
                  <img
                    src={mysoulLogo}
                    alt="MySoul School"
                    className="
                      h-[50px]
                      w-auto
                      object-contain
                    "
                  />
                </button>

                {/* Drawer close button */}

                <motion.button
                  type="button"
                  whileTap={{
                    scale: 0.9,
                  }}
                  onClick={() =>
                    setDrawerOpen(false)
                  }
                  className="
                    relative
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-md
                    border
                    border-[#C98A3D]/30
                    text-[#543322]
                    transition-all
                    duration-300
                    hover:border-[#A95508]/50
                    hover:bg-[#A95508]/5
                    hover:text-[#A95508]
                  "
                  aria-label="Close navigation menu"
                >

                  {/* Animated X */}

                  <span
                    className="
                      absolute
                      h-[1.5px]
                      w-[18px]
                      rotate-45
                      rounded-full
                      bg-current
                    "
                  />

                  <span
                    className="
                      absolute
                      h-[1.5px]
                      w-[18px]
                      -rotate-45
                      rounded-full
                      bg-current
                    "
                  />

                </motion.button>

              </div>

              {/* =================================================
                  DRAWER CONTENT
              ================================================== */}

              <div
                className="
                  relative
                  z-10
                  flex
                  flex-1
                  flex-col
                  justify-center
                  py-8
                "
              >

                {/* Small label */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    ...navTransition,
                    delay: 0.08,
                  }}
                  className="
                    mb-6
                    flex
                    items-center
                    gap-3
                  "
                >

                  <Sparkles
                    className="
                      h-3.5
                      w-3.5
                      text-[#B96819]
                    "
                    strokeWidth={1.5}
                  />

                  <span
                    className="
                      font-poppins
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.28em]
                      text-[#A95508]
                    "
                  >
                    Explore MySoul
                  </span>

                  <span
                    className="
                      h-px
                      flex-1
                      bg-gradient-to-r
                      from-[#C98A3D]/40
                      to-transparent
                    "
                  />

                </motion.div>

                {/* =================================================
                    NAV LINKS
                ================================================== */}

                <ul
                  className="
                    border-t
                    border-[#C98A3D]/15
                  "
                >

                  {navItems.map(
                    (item, index) => {
                      const active =
                        isActive(item)

                      return (
                        <motion.li
                          key={item.name}
                          initial={{
                            opacity: 0,
                            x: 25,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            ...navTransition,
                            delay:
                              index * 0.055 +
                              0.12,
                          }}
                        >

                          <Link
                            to={item.path}
                            onClick={(event) =>
                              handleNavClick(
                                event,
                                item
                              )
                            }
                            className={`
                              group
                              relative
                              flex
                              min-h-[66px]
                              items-center
                              justify-between
                              border-b
                              border-[#C98A3D]/15
                              font-playfair
                              text-[27px]
                              leading-none
                              transition-colors
                              duration-300
                              sm:min-h-[72px]
                              sm:text-[31px]

                              ${
                                active
                                  ? 'text-[#A95508]'
                                  : 'text-[#40291D] hover:text-[#A95508]'
                              }
                            `}
                          >

                            <span>
                              {item.name}
                            </span>

                            {/* Right indicator */}

                            <span
                              className={`
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-full
                                border
                                transition-all
                                duration-300

                                ${
                                  active
                                    ? `
                                      border-[#B96819]/40
                                      bg-[#B96819]/10
                                      text-[#A95508]
                                    `
                                    : `
                                      border-[#C98A3D]/15
                                      text-[#B96819]/50
                                      group-hover:border-[#B96819]/40
                                      group-hover:bg-[#B96819]/10
                                      group-hover:text-[#A95508]
                                    `
                                }
                              `}
                            >

                              <ArrowUpRight
                                className="
                                  h-4
                                  w-4
                                  transition-transform
                                  duration-300
                                  group-hover:-translate-y-0.5
                                  group-hover:translate-x-0.5
                                "
                                strokeWidth={1.6}
                              />

                            </span>

                          </Link>

                        </motion.li>
                      )
                    }
                  )}

                </ul>

              </div>

              {/* =================================================
                  DRAWER FOOTER
              ================================================== */}

              <div
                className="
                  relative
                  z-10
                  shrink-0
                "
              >

                {/* Small divider */}

                <div
                  className="
                    mb-4
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >

                  <span
                    className="
                      h-px
                      w-10
                      bg-[#C98A3D]/30
                    "
                  />

                  <span
                    className="
                      h-1.5
                      w-1.5
                      rotate-45
                      bg-[#B96819]
                    "
                  />

                  <span
                    className="
                      h-px
                      w-10
                      bg-[#C98A3D]/30
                    "
                  />

                </div>

                <CTAButton
                  onClick={
                    handleConsultation
                  }
                  className="
                    min-h-[50px]
                    w-full
                    text-[10px]
                    sm:min-h-[54px]
                  "
                >
                  Book Consultation
                </CTAButton>

              </div>

            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}