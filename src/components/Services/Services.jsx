import { useState } from 'react'
import { SERVICE_ILLUSTRATIONS } from './ServiceIllustrations'
import {
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Heart,
  ScrollText,
  GraduationCap,
} from 'lucide-react'


/* =========================================================
   SERVICE CATEGORIES
========================================================= */

const CATEGORIES = [
  {
    label: 'All Services',
    value: 'all',
    icon: Sparkles,
  },
  {
    label: 'Consultations',
    value: 'consultations',
    icon: Heart,
  },
  {
    label: 'Reports',
    value: 'reports',
    icon: ScrollText,
  },
  {
    label: 'Courses',
    value: 'courses',
    icon: GraduationCap,
  },
]


/* =========================================================
   SERVICES DATA
========================================================= */

const SERVICES = [

  /* ---------------- CONSULTATIONS ---------------- */

  {
    id: 1,
    category: 'consultations',
    icon: SERVICE_ILLUSTRATIONS.personalAstrology,
    badge: '1-on-1',
    title: 'Personal Astrology Consultation',
    desc: 'Get personalized guidance for clear life decisions and greater clarity.',
    cta: 'Explore Service',
  },

  {
    id: 2,
    category: 'consultations',
    icon: SERVICE_ILLUSTRATIONS.careerGuidance,
    badge: 'Popular',
    title: 'Career Guidance Session',
    desc: 'Discover your professional potential with detailed planetary insights.',
    cta: 'Explore Service',
  },

  {
    id: 3,
    category: 'consultations',
    icon: SERVICE_ILLUSTRATIONS.marriage,
    badge: '7L+ Served',
    title: 'Marriage Consultation',
    desc: 'Understand compatibility, relationships, and auspicious wedding timings.',
    cta: 'Explore Service',
  },

  {
    id: 4,
    category: 'consultations',
    icon: SERVICE_ILLUSTRATIONS.health,
    badge: 'Expert',
    title: 'Health Consultation',
    desc: 'Understand health patterns and receive personalized Vedic guidance.',
    cta: 'Explore Service',
  },


  /* ---------------- REPORTS ---------------- */

  {
    id: 5,
    category: 'reports',
    icon: SERVICE_ILLUSTRATIONS.kundliReport,
    badge: "India's No.1",
    title: 'Premium Personalized Kundli',
    desc: 'Get detailed life guidance through your customized birth chart.',
    cta: 'Explore Report',
  },

  {
    id: 6,
    category: 'reports',
    icon: SERVICE_ILLUSTRATIONS.financeReport,
    badge: 'Bestseller',
    title: 'Career & Finance Report',
    desc: 'Understand career opportunities, financial growth, and key milestones.',
    cta: 'Explore Report',
  },

  {
    id: 7,
    category: 'reports',
    icon: SERVICE_ILLUSTRATIONS.compatibility,
    badge: 'Premium',
    title: 'Marriage Compatibility Report',
    desc: 'Explore Kundli compatibility and relationship harmony in depth.',
    cta: 'Explore Report',
  },

  {
    id: 8,
    category: 'reports',
    icon: SERVICE_ILLUSTRATIONS.wellness,
    badge: 'Detailed',
    title: 'Health & Wellness Report',
    desc: 'Discover planetary health patterns with personalized Vedic remedies.',
    cta: 'Explore Report',
  },


  /* ---------------- COURSES ---------------- */

  {
    id: 9,
    category: 'courses',
    icon: SERVICE_ILLUSTRATIONS.astrologyCourse,
    badge: 'Beginner',
    title: 'Astrology Foundation Course',
    desc: 'Learn Vedic astrology from birth charts to planetary influences.',
    cta: 'View Course',
  },

  {
    id: 10,
    category: 'courses',
    icon: SERVICE_ILLUSTRATIONS.numerology,
    badge: 'Advanced',
    title: 'Numerology Masterclass',
    desc: 'Decode numbers, personality patterns, and important life paths.',
    cta: 'View Course',
  },

  {
    id: 11,
    category: 'courses',
    icon: SERVICE_ILLUSTRATIONS.meditation,
    badge: 'Self-Paced',
    title: 'Meditation & Healing Course',
    desc: 'Learn ancient practices for inner peace, healing, and spiritual growth.',
    cta: 'View Course',
  },

  {
    id: 12,
    category: 'courses',
    icon: SERVICE_ILLUSTRATIONS.manifestation,
    badge: 'Live Batch',
    title: 'Manifestation Mastery Course',
    desc: 'Learn practical techniques to create abundance and meaningful change.',
    cta: 'View Course',
  },
]


/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({ service, index }) {

  const {
    icon: ServiceIcon,
    title,
    desc,
    cta,
  } = service

  const serviceNumber = String(index + 1).padStart(2, '0')


  return (
    <article className="service-card group">

      {/* ===================================================
          CARD TOP
      =================================================== */}

      <div className="service-card-top">


        <div className="service-illustration-wrap">

          <span
            aria-hidden="true"
            className="service-illustration-ring"
          />

          <ServiceIcon
            aria-hidden="true"
            className="service-illustration"
          />

        </div>

      </div>


      {/* ===================================================
          CARD CONTENT
      =================================================== */}

      <div className="service-card-content">

        <h3 className="service-card-title">
          {title}
        </h3>


        <p className="service-card-description">
          {desc}
        </p>

      </div>


      {/* ===================================================
          CENTERED CTA
      =================================================== */}

      <div className="service-card-footer">

        <button
          type="button"
          className="service-card-cta"
        >

          <span>
            {cta}
          </span>


        </button>

      </div>


      {/* ===================================================
          BOTTOM HOVER ACCENT
      =================================================== */}

      <span
        aria-hidden="true"
        className="service-card-hover-line"
      />

    </article>
  )
}


/* =========================================================
   SERVICES SECTION
========================================================= */

export default function Services() {

  const [activeTab, setActiveTab] = useState('all')
  const [showAll, setShowAll] = useState(false)


  /* =======================================================
     FILTER SERVICES
  ======================================================= */

  const filteredServices =
    activeTab === 'all'
      ? SERVICES
      : SERVICES.filter(
          (service) =>
            service.category === activeTab
        )


  /* =======================================================
     VISIBLE SERVICES
  ======================================================= */

  const visibleServices = showAll
    ? filteredServices
    : filteredServices.slice(0, 4)


  /* =======================================================
     CATEGORY CHANGE
  ======================================================= */

  const handleTabChange = (value) => {
    setActiveTab(value)
    setShowAll(false)
  }


  /* =======================================================
     SHOW MORE / SHOW LESS
  ======================================================= */

  const handleShowMore = () => {
    setShowAll((current) => !current)
  }


  return (
    <section
      id="services"
      className="services-section"
    >

      {/* ===================================================
          BACKGROUND ATMOSPHERE
      =================================================== */}

      <div
        aria-hidden="true"
        className="services-glow services-glow-main"
      />

      <div
        aria-hidden="true"
        className="services-glow services-glow-left"
      />

      <div
        aria-hidden="true"
        className="services-glow services-glow-right"
      />


      {/* ===================================================
          MAIN CONTAINER
      =================================================== */}

      <div className="services-container">


        {/* =================================================
            HEADER
        ================================================= */}

        <header className="services-header">

          <div className="services-eyebrow">

            <span
              aria-hidden="true"
              className="services-eyebrow-line"
            />

            <span>
              Discover Your Path
            </span>

            <span
              aria-hidden="true"
              className="services-eyebrow-line"
            />

          </div>


          <h2 className="services-heading">
            Services for your{' '}
            <span>journey</span>
          </h2>


          <p className="services-subtitle">
            Thoughtfully designed consultations, reports and
            learning experiences to bring greater clarity
            to the questions that matter most.
          </p>

        </header>


        {/* =================================================
            FILTER NAVIGATION
        ================================================= */}

        <div className="services-filter-wrapper">

          <div
            role="tablist"
            aria-label="Service categories"
            className="services-filter"
          >

            {CATEGORIES.map((category) => {

              const CategoryIcon = category.icon

              const active =
                activeTab === category.value


              return (
                <button
                  key={category.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() =>
                    handleTabChange(category.value)
                  }
                  className={`
                    services-filter-item
                    ${active ? 'is-active' : ''}
                  `}
                >

                  <CategoryIcon
                    aria-hidden="true"
                    className="services-filter-icon"
                    strokeWidth={1.7}
                  />

                  <span>
                    {category.label}
                  </span>

                </button>
              )
            })}

          </div>

        </div>


        {/* =================================================
            SERVICES GRID
        ================================================= */}

        <div className="services-cards">

          {visibleServices.map((service, index) => (

            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />

          ))}

        </div>


        {/* =================================================
            VIEW ALL SERVICES
        ================================================= */}

        {filteredServices.length > 4 && (

          <div className="services-more">

            <button
              type="button"
              onClick={handleShowMore}
              aria-expanded={showAll}
              aria-label={
                showAll
                  ? 'Show fewer services'
                  : 'Show more services'
              }
              className="services-more-button"
            >

              <span>
                {showAll
                  ? 'Show Less'
                  : 'View All Services'}
              </span>

              <ChevronDown
                aria-hidden="true"
                className={`
                  services-more-icon
                  ${showAll ? 'is-open' : ''}
                `}
                strokeWidth={1.7}
              />

            </button>

          </div>

        )}

      </div>


      {/* ===================================================
          COMPONENT STYLES
      =================================================== */}

      <style>{`

        /* =================================================
           SECTION
        ================================================= */

        .services-section {
          position: relative;
          overflow: hidden;

          background: #F9F3E9;

          padding:
            72px
            0
            78px;
        }


        /* =================================================
           BACKGROUND GLOWS
        ================================================= */

        .services-glow {
          position: absolute;

          pointer-events: none;

          border-radius: 999px;

          filter: blur(70px);
        }


        .services-glow-main {
          top: -120px;
          left: 50%;

          width: 760px;
          height: 420px;

          transform:
            translateX(-50%);

          background:
            radial-gradient(
              circle,
              rgba(201, 138, 61, 0.10) 0%,
              rgba(201, 138, 61, 0) 70%
            );
        }


        .services-glow-left {
          left: -220px;
          top: 42%;

          width: 420px;
          height: 420px;

          background:
            rgba(170, 86, 5, 0.018);
        }


        .services-glow-right {
          right: -220px;
          bottom: -100px;

          width: 420px;
          height: 420px;

          background:
            rgba(201, 138, 61, 0.025);
        }


        /* =================================================
           CONTAINER
        ================================================= */

        .services-container {
          position: relative;
          z-index: 2;

          width:
            min(
              calc(100% - 48px),
              1320px
            );

          margin:
            0 auto;
        }


        /* =================================================
           HEADER
        ================================================= */

        .services-header {
          max-width: 780px;

          margin:
            0 auto;

          text-align: center;
        }


        /* =================================================
           EYEBROW
        ================================================= */

        .services-eyebrow {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 14px;

          margin-bottom: 18px;

          font-family:
            Poppins,
            sans-serif;

          font-size: 10px;

          font-weight: 600;

          letter-spacing: 0.28em;

          line-height: 1;

          text-transform: uppercase;

          color: #AA5605;
        }


        .services-eyebrow-line {
          width: 48px;
          height: 1px;

          background:
            rgba(170, 86, 5, 0.55);
        }


        /* =================================================
           SECTION HEADING
        ================================================= */

        .services-heading {
          margin: 0;

          font-family:
            Playfair Display,
            Georgia,
            serif;

          font-size:
            clamp(
              2.25rem,
              4vw,
              3.5rem
            );

          font-weight: 600;

          line-height: 1.04;

          letter-spacing: -0.035em;

          color:
            #54230C;
        }


        .services-heading span {
          color:
            #AA5605;
        }


        /* =================================================
           SUBTITLE
        ================================================= */

        .services-subtitle {
          max-width: 660px;

          margin:
            20px auto 0;

          font-family:
            Poppins,
            sans-serif;

          font-size: 14px;

          line-height: 1.8;

          color:
            #765B48;
        }


        /* =================================================
           FILTER WRAPPER
        ================================================= */

        .services-filter-wrapper {
          display: flex;

          justify-content: center;

          margin-top: 42px;
        }


        /* =================================================
           FILTER BAR
        ================================================= */

        .services-filter {
          display: flex;

          align-items: center;

          gap: 2px;

          max-width: 100%;

          padding: 4px;

          overflow-x: auto;

          border:
            1px solid
            rgba(170, 86, 5, 0.18);

          border-radius: 5px;

          background:
            rgba(255, 252, 247, 0.78);

          box-shadow:
            0 2px 8px
            rgba(84, 35, 12, 0.025);

          scrollbar-width: none;

          -ms-overflow-style: none;
        }


        .services-filter::-webkit-scrollbar {
          display: none;
        }


        /* =================================================
           FILTER ITEM
        ================================================= */

        .services-filter-item {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 7px;

          flex-shrink: 0;

          min-height: 36px;

          padding:
            0
            16px;

          border:
            1px solid
            transparent;

          border-radius: 4px;

          background:
            transparent;

          font-family:
            Poppins,
            sans-serif;

          font-size: 10.5px;

          font-weight: 500;

          color:
            #765B48;

          cursor: pointer;

          transition:
            color 260ms ease,
            background-color 260ms ease,
            border-color 260ms ease,
            box-shadow 260ms ease,
            transform 200ms ease;
        }


        .services-filter-item:hover:not(.is-active) {
          color:
            #AA5605;

          background:
            rgba(201, 138, 61, 0.055);

          border-color:
            rgba(201, 138, 61, 0.16);
        }


        /* =================================================
           ACTIVE FILTER
        ================================================= */

        .services-filter-item.is-active {
          color:
            #FFF9EF;

          background:
            #AA5605;

          border-color:
            #AA5605;

          border-radius: 4px;

          box-shadow:
            0 2px 7px
            rgba(170, 86, 5, 0.12);
        }


        .services-filter-item.is-active:hover {
          color:
            #FFF9EF;

          background:
            #8D4503;

          border-color:
            #8D4503;
        }


        .services-filter-item:active {
          transform:
            translateY(1px);
        }


        /* =================================================
           FILTER ICON
        ================================================= */

        .services-filter-icon {
          width: 14px;
          height: 14px;

          flex-shrink: 0;

          transition:
            transform 260ms ease,
            opacity 260ms ease;
        }


        .services-filter-item:hover
        .services-filter-icon {
          transform:
            translateY(-0.5px);
        }


        /* =================================================
           SERVICES GRID
        ================================================= */

        .services-cards {
          display: grid;

          grid-template-columns:
            repeat(
              4,
              minmax(0, 1fr)
            );

          gap: 0;

          margin-top: 54px;

          border-top:
            1px solid
            rgba(170, 86, 5, 0.20);

          border-left:
            1px solid
            rgba(170, 86, 5, 0.20);
        }


        /* =================================================
           SERVICE CARD
        ================================================= */

        .service-card {
          position: relative;

          display: flex;

          flex-direction: column;

          min-width: 0;

          min-height: 360px;

          padding:
            28px
            28px
            24px;

          overflow: hidden;

          border-right:
            1px solid
            rgba(170, 86, 5, 0.20);

          border-bottom:
            1px solid
            rgba(170, 86, 5, 0.20);

          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.18),
              rgba(201, 138, 61, 0.025)
            );

          transform:
            translateY(0);

          transition:
            transform 420ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              ),
            background 420ms ease,
            box-shadow 420ms ease,
            border-color 420ms ease;
        }


        /* =================================================
           PROFESSIONAL HOVER
        ================================================= */

        .service-card:hover {
          z-index: 2;

          transform:
            translateY(-3px);

          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.58),
              rgba(201, 138, 61, 0.055)
            );

          border-color:
            rgba(170, 86, 5, 0.28);

          box-shadow:
            0 10px 26px
            rgba(84, 35, 12, 0.055),

            0 2px 7px
            rgba(170, 86, 5, 0.035);
        }


        /* =================================================
           CARD TOP
        ================================================= */

        .service-card-top {
          display: flex;

          align-items: flex-start;

          justify-content: space-between;

          height: 86px;

          padding-bottom: 16px;

          border-bottom:
            1px solid
            rgba(170, 86, 5, 0.17);
        }


        /* =================================================
           NUMBER
        ================================================= */

        .service-number {
          display: block;

          padding-top: 4px;

          font-family:
            Poppins,
            sans-serif;

          font-size: 10px;

          font-weight: 600;

          letter-spacing: 0.18em;

          color:
            #AA5605;
        }


        /* =================================================
           ILLUSTRATION WRAPPER
        ================================================= */

        .service-illustration-wrap {
          position: relative;

          display: flex;

          align-items: center;

          justify-content: center;

          width: 72px;
          height: 72px;

          color:
            #AA5605;
        }


        /* =================================================
           ILLUSTRATION RING
        ================================================= */

        .service-illustration-ring {
          position: absolute;

          inset: 1px;

          border:
            1px solid
            rgba(201, 138, 61, 0.30);

          border-radius: 50%;

          background:
            rgba(255, 252, 247, 0.22);

          transition:
            transform 500ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              ),
            border-color 350ms ease,
            background-color 350ms ease;
        }


        .service-card:hover
        .service-illustration-ring {
          transform:
            scale(1.08);

          border-color:
            rgba(170, 86, 5, 0.45);

          background:
            rgba(201, 138, 61, 0.045);
        }


        /* =================================================
           ILLUSTRATION
        ================================================= */

        .service-illustration {
          position: relative;

          z-index: 2;

          width: 46px;
          height: 46px;

          transition:
            transform 450ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              ),
            color 300ms ease;
        }


        .service-card:hover
        .service-illustration {
          transform:
            translateY(-2px)
            scale(1.035);

          color:
            #8D4503;
        }


        /* =================================================
           CARD CONTENT

           IMPORTANT:
           Fixed height creates consistent vertical
           alignment between all cards.
        ================================================= */

        .service-card-content {
          display: flex;

          flex-direction: column;

          align-items: center;

          width: 100%;

          min-height: 150px;

          padding-top: 34px;

          text-align: center;
        }


        /* =================================================
           TITLE

           CENTERED
        ================================================= */

        .service-card-title {
          display: -webkit-box;

          width: 100%;

          min-height: 54px;
          max-height: 54px;

          max-width: 320px;

          overflow: hidden;

          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;

          margin: 0;

          font-family:
            Playfair Display,
            Georgia,
            serif;

          font-size: 22px;

          font-weight: 600;

          line-height: 1.22;

          letter-spacing:
            -0.02em;

          color:
            #54230C;

          text-align: center;

          transition:
            color 300ms ease;
        }


        .service-card:hover
        .service-card-title {
          color:
            #8D4503;
        }


        /* =================================================
           DESCRIPTION

           CENTERED
        ================================================= */

        .service-card-description {
          display: -webkit-box;

          width: 100%;

          max-width: 320px;

          min-height: 48px;
          max-height: 48px;

          margin:
            10px
            auto
            0;

          overflow: hidden;

          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;

          font-family:
            Poppins,
            sans-serif;

          font-size: 13px;

          font-weight: 400;

          line-height: 1.65;

          color:
            #765B48;

          text-align: center;
        }


        /* =================================================
           CTA FOOTER

           margin-top: auto ensures every CTA sits at
           exactly the same vertical position.
        ================================================= */

        .service-card-footer {
          display: flex;

          align-items: center;

          justify-content: center;

          width: 100%;

          margin-top: auto;

          padding-top: 22px;
        }


        /* =================================================
           PREMIUM CTA BUTTON
        ================================================= */

        .service-card-cta {
          position: relative;

          isolation: isolate;

          display: inline-flex;

          align-items: center;

          justify-content: center;

          gap: 9px;

          width: 192px;

          min-height: 42px;

          padding:
            0.68rem
            1.1rem;

          overflow: hidden;

          border:
            1px solid
            rgba(170, 86, 5, 0.58);

          border-radius: 3px;

          background:
            rgba(255, 250, 241, 0.34);

          font-family:
            Poppins,
            sans-serif;

          font-size: 9px;

          font-weight: 600;

          line-height: 1;

          letter-spacing:
            0.16em;

          text-transform: uppercase;

          color:
            #8D4503;

          cursor: pointer;

          box-shadow:
            0 2px 8px
            rgba(84, 35, 12, 0.035);

          transition:
            color 320ms ease,
            border-color 320ms ease,
            box-shadow 320ms ease,
            transform 320ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        /* =================================================
           CTA FILL
        ================================================= */

        .service-card-cta::before {
          content: "";

          position: absolute;

          inset: 0;

          z-index: -1;

          background:
            linear-gradient(
              105deg,
              #8D4503 0%,
              #AA5605 52%,
              #C98A3D 100%
            );

          transform:
            translateX(-101%);

          transition:
            transform 420ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        /* =================================================
           CTA HOVER
        ================================================= */

        .service-card-cta:hover {
          transform:
            translateY(-2px);

          border-color:
            #AA5605;

          color:
            #FFF9EF;

          box-shadow:
            0 7px 18px
            rgba(170, 86, 5, 0.18);
        }


        .service-card-cta:hover::before {
          transform:
            translateX(0);
        }


        /* =================================================
           CTA CONTENT
        ================================================= */

        .service-card-cta span,
        .service-card-cta-icon {
          position: relative;

          z-index: 1;
        }


        /* =================================================
           CTA ARROW
        ================================================= */

        .service-card-cta-icon {
          width: 14px;
          height: 14px;

          flex-shrink: 0;

          transition:
            transform 360ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        .service-card-cta:hover
        .service-card-cta-icon {
          transform:
            translate(
              2px,
              -2px
            );
        }


        /* =================================================
           BOTTOM HOVER ACCENT
        ================================================= */

        .service-card-hover-line {
          position: absolute;

          left: 0;

          bottom: 0;

          width: 0;

          height: 2px;

          background:
            linear-gradient(
              90deg,
              #8D4503,
              #C98A3D
            );

          transition:
            width 500ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        .service-card:hover
        .service-card-hover-line {
          width: 100%;
        }


        /* =================================================
           VIEW ALL SERVICES
        ================================================= */

        .services-more {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin-top: 38px;
        }


        .services-more-button {
          position: relative;

          isolation: isolate;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 9px;

          min-width: 180px;

          min-height: 42px;

          padding:
            0.68rem
            1.15rem;

          overflow: hidden;

          border:
            1px solid
            rgba(170, 86, 5, 0.58);

          border-radius: 3px;

          background:
            rgba(255, 250, 241, 0.5);

          font-family:
            Poppins,
            sans-serif;

          font-size: 9px;

          font-weight: 600;

          line-height: 1;

          letter-spacing:
            0.16em;

          text-transform: uppercase;

          color:
            #8D4503;

          cursor: pointer;

          box-shadow:
            0 2px 8px
            rgba(84, 35, 12, 0.035);

          transition:
            color 320ms ease,
            border-color 320ms ease,
            box-shadow 320ms ease,
            transform 320ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        .services-more-button::before {
          content: "";

          position: absolute;

          inset: 0;

          z-index: -1;

          background:
            linear-gradient(
              105deg,
              #8D4503 0%,
              #AA5605 52%,
              #C98A3D 100%
            );

          transform:
            translateX(-101%);

          transition:
            transform 420ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        .services-more-button:hover {
          transform:
            translateY(-2px);

          border-color:
            #AA5605;

          color:
            #FFF9EF;

          box-shadow:
            0 8px 20px
            rgba(170, 86, 5, 0.17);
        }


        .services-more-button:hover::before {
          transform:
            translateX(0);
        }


        .services-more-button span,
        .services-more-icon {
          position: relative;

          z-index: 1;
        }


        .services-more-icon {
          width: 15px;
          height: 15px;

          flex-shrink: 0;

          transition:
            transform 360ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }


        .services-more-button:hover
        .services-more-icon {
          transform:
            translateY(2px);
        }


        .services-more-icon.is-open {
          transform:
            rotate(180deg);
        }


        .services-more-button:hover
        .services-more-icon.is-open {
          transform:
            rotate(180deg)
            translateY(-2px);
        }


        /* =================================================
           LARGE TABLET
        ================================================= */

        @media (max-width: 1199px) {

          .services-cards {
            grid-template-columns:
              repeat(
                2,
                minmax(0, 1fr)
              );
          }


          .service-card {
            min-height: 350px;
          }
        }


        /* =================================================
           TABLET
        ================================================= */

        @media (max-width: 900px) {

          .services-section {
            padding-top: 62px;

            padding-bottom: 68px;
          }


          .services-container {
            width:
              min(
                calc(100% - 36px),
                760px
              );
          }


          .services-cards {
            margin-top: 44px;
          }


          .service-card {
            min-height: 340px;

            padding:
              22px
              22px
              20px;
          }


          .service-card-title {
            font-size: 20px;
          }


          .service-card-description {
            font-size: 12px;
          }
        }


        /* =================================================
           MOBILE
           TWO CARDS PER ROW
        ================================================= */

        @media (max-width: 767px) {

          .services-section {
            padding-top: 54px;

            padding-bottom: 60px;
          }


          .services-container {
            width:
              calc(100% - 24px);
          }


          /* -----------------------------------------------
             HEADER
          ----------------------------------------------- */

          .services-eyebrow {
            gap: 9px;

            margin-bottom: 14px;

            font-size: 8px;

            letter-spacing:
              0.23em;
          }


          .services-eyebrow-line {
            width: 28px;
          }


          .services-heading {
            font-size:
              clamp(
                2rem,
                9vw,
                2.65rem
              );
          }


          .services-subtitle {
            margin-top: 15px;

            max-width: 520px;

            font-size: 11px;

            line-height: 1.75;
          }


          /* -----------------------------------------------
             FILTER
          ----------------------------------------------- */

          .services-filter-wrapper {
            justify-content:
              flex-start;

            margin-top: 28px;
          }


          .services-filter {
            width: 100%;

            justify-content:
              flex-start;

            padding: 3px;

            border-radius: 5px;
          }


          .services-filter-item {
            min-height: 34px;

            padding:
              0
              11px;

            font-size: 9px;

            gap: 5px;

            border-radius: 3px;
          }


          .services-filter-icon {
            width: 12px;

            height: 12px;
          }


          /* -----------------------------------------------
             GRID
          ----------------------------------------------- */

          .services-cards {
            grid-template-columns:
              repeat(
                2,
                minmax(0, 1fr)
              );

            margin-top: 30px;
          }


          /* -----------------------------------------------
             CARD
          ----------------------------------------------- */

          .service-card {
            min-height: 285px;

            padding:
              17px
              15px
              18px;
          }


          /* -----------------------------------------------
             CARD TOP
          ----------------------------------------------- */

          .service-card-top {
            height: 64px;

            padding-bottom: 12px;
          }


          /* -----------------------------------------------
             NUMBER
          ----------------------------------------------- */

          .service-number {
            padding-top: 3px;

            font-size: 8px;
          }


          /* -----------------------------------------------
             ICON
          ----------------------------------------------- */

          .service-illustration-wrap {
            width: 50px;

            height: 50px;
          }


          .service-illustration {
            width: 37px;

            height: 37px;
          }


          /* -----------------------------------------------
             CONTENT
          ----------------------------------------------- */

          .service-card-content {
            min-height: 112px;

            padding-top: 20px;
          }


          /* -----------------------------------------------
             TITLE
          ----------------------------------------------- */

          .service-card-title {
            min-height: 45px;

            max-height: 45px;

            max-width: 180px;

            font-size: 16px;

            line-height: 1.4;

            text-align: center;
          }


          /* -----------------------------------------------
             DESCRIPTION
          ----------------------------------------------- */

          .service-card-description {
            min-height: 38px;

            max-height: 38px;

            max-width: 180px;

            margin-top: 7px;

            font-size: 9.5px;

            line-height: 1.8;

            text-align: center;
          }


          /* -----------------------------------------------
             CENTERED CTA
          ----------------------------------------------- */

          .service-card-footer {
            padding-top: 12px;
          }


          .service-card-cta {
            width: 100%;

            min-width: 0;

            max-width: 150px;

            min-height: 34px;

            padding:
              0.55rem
              0.65rem;

            gap: 6px;

            font-size: 7.5px;

            letter-spacing:
              0.10em;
          }


          .service-card-cta-icon {
            width: 12px;

            height: 12px;
          }


          /* -----------------------------------------------
             VIEW ALL
          ----------------------------------------------- */

          .services-more {
            margin-top: 28px;
          }


          .services-more-button {
            min-width: 160px;

            min-height: 38px;

            font-size: 8px;
          }
        }


        /* =================================================
           SMALL MOBILE
        ================================================= */

        @media (max-width: 390px) {

          .services-container {
            width:
              calc(100% - 18px);
          }


          .services-cards {
            grid-template-columns:
              repeat(
                2,
                minmax(0, 1fr)
              );
          }


          .service-card {
            min-height: 260px;

            padding:
              15px
              12px
              16px;
          }


          .service-card-top {
            height: 60px;

            padding-bottom: 12px;
          }


          .service-illustration-wrap {
            width: 45px;

            height: 45px;
          }


          .service-illustration {
            width: 33px;

            height: 33px;
          }


          .service-card-content {
            min-height: 100px;

            padding-top: 17px;
          }


          .service-card-title {
            min-height: 42px;

            max-height: 42px;

            max-width: 145px;

            font-size: 14px;

            line-height: 1.45;
          }


          .service-card-description {
            min-height: 32px;

            max-height: 32px;

            max-width: 145px;

            margin-top: 7px;

            font-size: 8.5px;

            line-height: 1.75;
          }


          .service-card-footer {
            margin-top: auto;

            padding-top: 10px;
          }


          .service-card-cta {
            width: 100%;

            max-width: 125px;

            min-height: 32px;

            padding:
              0.5rem
              0.45rem;

            font-size: 6.8px;

            letter-spacing:
              0.08em;

            gap: 5px;
          }


          .service-card-cta-icon {
            width: 11px;

            height: 11px;
          }


          .services-filter-item {
            padding:
              0
              9px;

            font-size: 8px;
          }


          .services-more-button {
            min-width: 145px;

            min-height: 36px;

            font-size: 7.5px;
          }
        }


        /* =================================================
           VERY SMALL WIDTH
        ================================================= */

        @media (max-width: 340px) {

          .services-container {
            width:
              calc(100% - 14px);
          }


          .service-card {
            min-height: 245px;

            padding:
              14px
              10px
              15px;
          }


          .service-card-title {
            font-size: 13px;

            max-width: 125px;
          }


          .service-card-description {
            font-size: 8px;

            max-width: 125px;
          }


          .service-card-cta {
            max-width: 112px;

            min-height: 30px;

            padding:
              0.46rem
              0.4rem;

            font-size: 6.2px;

            gap: 4px;
          }


          .service-card-cta-icon {
            width: 10px;

            height: 10px;
          }
        }


        /* =================================================
           TOUCH DEVICES
        ================================================= */

        @media (hover: none) {

          .service-card:hover {
            transform: none;

            background:
              linear-gradient(
                145deg,
                rgba(255, 255, 255, 0.18),
                rgba(201, 138, 61, 0.025)
              );

            box-shadow: none;
          }


          .service-card:hover
          .service-illustration-ring {
            transform: none;

            border-color:
              rgba(201, 138, 61, 0.25);

            background:
              rgba(255, 252, 247, 0.22);
          }


          .service-card:hover
          .service-illustration {
            transform: none;

            color:
              #AA5605;
          }


          .service-card:hover
          .service-card-title {
            color:
              #54230C;
          }


          .service-card:hover
          .service-card-hover-line {
            width: 0;
          }


          .service-card-cta:hover,
          .services-more-button:hover {
            transform: none;

            color:
              #8D4503;

            border-color:
              rgba(170, 86, 5, 0.55);

            box-shadow:
              0 2px 8px
              rgba(84, 35, 12, 0.035);
          }


          .service-card-cta:hover::before,
          .services-more-button:hover::before {
            transform:
              translateX(-101%);
          }


          .service-card-cta:hover
          .service-card-cta-icon {
            transform: none;
          }

        }


        /* =================================================
           ACCESSIBILITY
        ================================================= */

        .service-card-cta:focus-visible,
        .services-more-button:focus-visible,
        .services-filter-item:focus-visible {
          outline: none;

          box-shadow:
            0 0 0 3px
              rgba(249, 243, 233, 0.95),
            0 0 0 5px
              rgba(170, 86, 5, 0.45);
        }


        /* =================================================
           REDUCED MOTION
        ================================================= */

        @media (prefers-reduced-motion: reduce) {

          .service-card,
          .service-card *,
          .services-filter-item,
          .services-more-button,
          .service-card-cta,
          .service-card-cta::before,
          .service-card-cta-icon {
            transition-duration:
              0.01ms !important;
          }

        }

      `}</style>

    </section>
  )
}