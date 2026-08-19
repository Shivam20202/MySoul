import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  Users,
} from "lucide-react";

/* =========================================================
   COURSE DATA
========================================================= */

const COURSES = [
  {
    id: 1,

    image:
      "https://images.pexels.com/photos/6931870/pexels-photo-6931870.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",

    imageAlt: "Astrology Foundation Mentorship Program",

    title: "Astrology Foundation Mentorship Program",

    desc:
      "Master Vedic astrology from the ground up. Decode birth charts, planetary influences, and life predictions with confidence.",

    students: 1240,

    duration: "12 Weeks",

    badge: "LIMITED OFFER",
  },

  {
    id: 2,

    image:
      "https://images.pexels.com/photos/7222056/pexels-photo-7222056.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",

    imageAlt: "Advanced Numerology Masterclass",

    title: "Advanced Numerology Masterclass",

    desc:
      "Unlock the ancient science of numbers. Decode life patterns, personalities, and destinies hidden within numerical vibrations.",

    students: 980,

    duration: "8 Weeks",

    badge: "LIMITED SEATS",
  },

  {
    id: 3,

    image:
      "https://images.pexels.com/photos/6932066/pexels-photo-6932066.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",

    imageAlt: "Live Advanced Vedic Astrology Program",

    title: "Live Advanced Vedic Astrology Program",

    desc:
      "A comprehensive live mentorship into Vedic astrology. Gain deep knowledge and practical skills to become a certified astrologer.",

    students: 760,

    duration: "16 Weeks",

    badge: "ONLY 10 SLOTS LEFT",
  },
];

/* =========================================================
   SUBTLE ORBITAL DETAIL
========================================================= */

function OrbitalDetail() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        -right-10
        -top-10
        z-0
        h-36
        w-36
        opacity-[0.16]
        transition-all
        duration-700
        group-hover:rotate-[18deg]
        group-hover:opacity-[0.28]
      "
    >
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="#C98A3D"
        strokeWidth="0.7"
      />

      <ellipse
        cx="60"
        cy="60"
        rx="46"
        ry="18"
        transform="rotate(-28 60 60)"
        stroke="#C98A3D"
        strokeWidth="0.7"
      />

      <ellipse
        cx="60"
        cy="60"
        rx="46"
        ry="18"
        transform="rotate(28 60 60)"
        stroke="#C98A3D"
        strokeWidth="0.7"
      />

      <circle
        cx="60"
        cy="60"
        r="2"
        fill="#C98A3D"
      />
    </svg>
  );
}

/* =========================================================
   COURSE CARD
========================================================= */

function CourseCard({ course }) {
  const {
    id,
    image,
    imageAlt,
    title,
    desc,
    students,
    duration,
    badge,
  } = course;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-40px",
      }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        relative
        flex
        h-full
        min-h-[470px]
        cursor-pointer
        flex-col
        overflow-hidden
        border
        border-[#E3D0B4]
        bg-[#FBF7EE]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[#CFA979]
        hover:shadow-[0_18px_42px_rgba(91,47,16,0.09)]
        sm:min-h-[480px]
      "
    >
      {/* =================================================
          DECORATIVE ORBIT
      ================================================= */}

      <OrbitalDetail />

      {/* =================================================
          COURSE INDEX
      ================================================= */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          px-4
          pb-1
          pt-4
          sm:px-5
          sm:pt-5
        "
      >
     

        <span
          className="
            h-px
            w-14
            bg-[#DCC5A5]
            sm:w-20
          "
        />
      </div>

      {/* =================================================
          IMAGE FRAME
      ================================================= */}

      <div
        className="
          relative
          z-10
          mx-4
          mt-3
          sm:mx-5
        "
      >
        {/* Offset frame */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -bottom-2
            -right-2
            h-full
            w-full
            border
            border-[#C98A3D]/35
            transition-all
            duration-500
            group-hover:-bottom-1
            group-hover:-right-1
          "
        />

        {/* Image */}

        <div
          className="
            relative
            aspect-[1.55/1]
            overflow-hidden
            bg-[#E9DDCC]
          "
        >
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-[cubic-bezier(0.22,1,0.36,1)]
              group-hover:scale-[1.055]
            "
          />

          {/* Warm hover overlay */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              bg-[#8D4503]
              opacity-0
              mix-blend-multiply
              transition-opacity
              duration-500
              group-hover:opacity-[0.14]
            "
          />

          {/* Bottom image gradient */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-x-0
              bottom-0
              h-24
              bg-gradient-to-t
              from-[#30170B]/35
              to-transparent
            "
          />

          {/* =================================================
              COURSE NUMBER
          ================================================= */}

          <div
            className="
              absolute
              left-4
              top-4
              z-10
              font-playfair
              text-[23px]
              font-medium
              leading-none
              text-[#FFF9EF]
              drop-shadow-[0_1px_4px_rgba(0,0,0,0.25)]
              transition-transform
              duration-500
              group-hover:-translate-y-1
            "
          >
            {String(id).padStart(2, "0")}
          </div>

          {/* =================================================
              LIMITED BADGE

              Absolute so it does NOT increase card height.
          ================================================= */}

          {badge && (
            <span
              className="
                absolute
                right-3
                top-3
                z-10
                max-w-[120px]
                border
                border-[#FFF8ED]/80
                bg-[#FFF8ED]/90
                px-2.5
                py-1.5
                text-center
                font-poppins
                text-[7px]
                font-semibold
                uppercase
                leading-none
                tracking-[0.12em]
                text-[#88430B]
                shadow-[0_2px_8px_rgba(48,23,11,0.08)]
                backdrop-blur-sm
                transition-all
                duration-300
                group-hover:bg-[#AA5605]
                group-hover:text-[#FFF9EF]
                sm:right-3.5
                sm:top-3.5
                sm:text-[7.5px]
              "
            >
              {badge}
            </span>
          )}
        </div>
      </div>

      {/* =================================================
          CONTENT
      ================================================= */}

      <div
        className="
          relative
          z-10
          flex
          flex-1
          flex-col
          px-4
          pb-3.5
          pt-5
          sm:px-5
          sm:pb-4
          sm:pt-5.5
        "
      >
        {/* =================================================
            EDITORIAL DIVIDER
        ================================================= */}

        <div
          aria-hidden="true"
          className="
            mb-3.5
            flex
            items-center
            gap-2
          "
        >
          <span
            className="
              h-px
              w-9
              bg-[#AA5605]
              transition-all
              duration-500
              group-hover:w-14
            "
          />

          <span
            className="
              h-px
              flex-1
              bg-[#E1CEB2]
            "
          />
        </div>

        {/* =================================================
            TITLE
        ================================================= */}

        <h3
          className="
            line-clamp-2
            min-h-[46px]
            max-w-[96%]
            font-playfair
            text-[19px]
            font-semibold
            leading-[1.17]
            tracking-[-0.02em]
            text-[#40291D]
            transition-colors
            duration-300
            group-hover:text-[#984A0C]
            sm:min-h-[48px]
            sm:text-[20px]
            lg:text-[21px]
          "
        >
          {title}
        </h3>

        {/* =================================================
            DESCRIPTION
            EXACTLY 2 LINES
        ================================================= */}

        <p
          className="
            mt-2
            line-clamp-2
            min-h-[32px]
            max-w-[94%]
            overflow-hidden
            font-poppins
            text-[10px]
            leading-[1.55]
            text-[#705D4D]
            sm:text-[10.5px]
            lg:text-[11px]
          "
        >
          {desc}
        </p>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div
          className="
            mt-auto
            pt-4
            sm:pt-4.5
          "
        >
          <div
            className="
              flex
              min-h-[34px]
              items-center
              gap-2.5
              border-t
              border-[#DEC9A9]
              pt-3
              font-poppins
              text-[8.5px]
              text-[#6F5A49]
              sm:gap-3
              sm:text-[9px]
            "
          >
            {/* Students */}

            <div
              className="
                flex
                cursor-default
                items-center
                gap-1.5
                whitespace-nowrap
              "
            >
              <Users
                className="
                  h-3.5
                  w-3.5
                  shrink-0
                  text-[#AA5605]
                "
                strokeWidth={1.5}
              />

              <span>
                {students.toLocaleString()}
                <span className="hidden sm:inline">
                  {" "}
                  Students
                </span>
              </span>
            </div>

            {/* Divider */}

            <span
              aria-hidden="true"
              className="
                h-3.5
                w-px
                shrink-0
                bg-[#D1B48C]
              "
            />

            {/* Duration */}

            <div
              className="
                flex
                cursor-default
                items-center
                gap-1.5
                whitespace-nowrap
              "
            >
              <Clock3
                className="
                  h-3.5
                  w-3.5
                  shrink-0
                  text-[#AA5605]
                "
                strokeWidth={1.5}
              />

              <span>{duration}</span>
            </div>

            {/* Spacer */}

            <span className="flex-1" />

            {/* =================================================
                EXPLORE BUTTON
            ================================================= */}

            <button
              type="button"
              aria-label={`Explore ${title}`}
              className="
                group/explore
                relative
                inline-flex
                h-8
                cursor-pointer
                items-center
                justify-center
                gap-2
                overflow-hidden
                rounded-[2px]
                border
                border-[#AA5605]
                bg-[#FFFDF9]
                px-3
                font-poppins
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-[#8D4503]
                shadow-[0_2px_8px_rgba(141,69,3,0.04)]
                transition-all
                duration-300
                hover:-translate-y-[1px]
                hover:text-[#FFF9EF]
                hover:shadow-[0_6px_16px_rgba(141,69,3,0.10)]
                active:translate-y-0
                sm:h-[34px]
                sm:px-3.5
                sm:text-[8.5px]
              "
            >
              {/* Hover fill */}

              <span
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  z-0
                  translate-y-full
                  bg-[#AA5605]
                  transition-transform
                  duration-300
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover/explore:translate-y-0
                "
              />

              <span className="relative z-10">
                Explore
              </span>

            </button>
          </div>
        </div>
      </div>

      {/* =================================================
          BOTTOM HOVER ACCENT
      ================================================= */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          h-[2px]
          w-0
          bg-[#AA5605]
          transition-all
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:w-full
        "
      />

      {/* =================================================
          CORNER DETAIL
      ================================================= */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-3
          left-3
          h-3
          w-3
          border-b
          border-l
          border-[#C98A3D]/50
          opacity-60
          transition-all
          duration-500
          group-hover:h-5
          group-hover:w-5
          sm:bottom-4
          sm:left-4
        "
      />
    </motion.article>
  );
}

/* =========================================================
   MOBILE COURSE STRIP
========================================================= */

function MobileCourseStrip() {
  return (
    <div
      className="
        courses-mobile-strip
        flex
        w-full
        gap-3
        overflow-x-auto
        overflow-y-hidden
        overscroll-x-contain
        pb-2
        snap-x
        snap-mandatory
        touch-pan-x
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
      "
    >
      {COURSES.map((course) => (
        <div
          key={course.id}
          className="
            courses-mobile-item
            min-w-0
            shrink-0
            snap-start
          "
        >
          <CourseCard course={course} />
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   COURSES SECTION
========================================================= */

export default function Courses() {
  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="
        relative
        overflow-hidden
        bg-[#FFFDF9]
        py-11
        sm:py-13
        lg:py-[70px]
      "
    >
      {/* =================================================
          SUBTLE SECTION ORBITS
      ================================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          top-16
          h-72
          w-72
          rounded-full
          border
          border-[#C98A3D]/[0.07]
          sm:-right-20
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-40
          bottom-8
          h-80
          w-80
          rounded-full
          border
          border-[#C98A3D]/[0.05]
        "
      />

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[1280px]
          px-4
          sm:px-6
          lg:px-10
        "
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div
          className="
            mb-8
            flex
            flex-col
            gap-5
            sm:mb-9
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 14,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[850px]"
          >
            {/* Eyebrow */}

            <div
              className="
                mb-2.5
                flex
                items-center
                gap-2
                font-poppins
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#A85B20]
                sm:text-[8.5px]
              "
            >
              <span className="h-px w-8 bg-[#C98A3D]" />

              <span>
                Learn • Practice • Master
              </span>

              <span className="h-px w-8 bg-[#C98A3D]" />
            </div>

            {/* Heading */}

            <h2
              id="courses-heading"
              className="
                font-playfair
                text-[31px]
                font-semibold
                leading-[1.04]
                tracking-[-0.04em]
                text-[#3E291D]
                sm:text-[37px]
                md:text-[42px]
                lg:text-[45px]
              "
            >
              Learn the Wisdom.
              <span className="text-[#AA5605]">
                {" "}
                Master the Practice.
              </span>
            </h2>

            {/* Description */}

            <p
              className="
                mt-2.5
                max-w-[740px]
                font-poppins
                text-[11.5px]
                leading-[1.6]
                text-[#6D5A4B]
                sm:text-[12.5px]
                md:text-[13px]
              "
            >
              Learn astrology and numerology through
              structured programs designed for deeper
              understanding and practical application.
            </p>
          </motion.div>
        </div>

        {/* =================================================
            DESKTOP — 3 CARDS
        ================================================= */}

        <div
          className="
            hidden
            gap-5
            lg:grid
            lg:grid-cols-3
            xl:gap-6
          "
        >
          {COURSES.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>

        {/* =================================================
            TABLET — 2 CARDS
        ================================================= */}

        <div
          className="
            hidden
            gap-5
            md:grid
            md:grid-cols-2
            lg:hidden
          "
        >
          {COURSES.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>

        {/* =================================================
            MOBILE — HORIZONTAL SCROLL
        ================================================= */}

        <div className="block md:hidden">
          <MobileCourseStrip />
        </div>

        {/* =================================================
            VIEW ALL COURSES — BOTTOM CTA
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 14,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-40px",
          }}
          transition={{
            duration: 0.55,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-8
            flex
            justify-center
            sm:mt-9
            lg:mt-10
          "
        >
          <button
            type="button"
            className="
              group/view-all
              relative
              inline-flex
              h-11
              cursor-pointer
              items-center
              justify-center
              gap-3
              overflow-hidden
              rounded-[2px]
              border
              border-[#AA5605]
              bg-transparent
              px-6
              font-playfair
              text-[13px]
              font-semibold
              tracking-[0.01em]
              text-[#733B1A]
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:text-[#FFF9EF]
              hover:shadow-[0_12px_28px_rgba(141,69,3,0.14)]
              active:translate-y-0
              sm:h-12
              sm:px-7
              sm:text-[13.5px]
            "
          >
            {/* Animated fill */}

            <span
              aria-hidden="true"
              className="
                absolute
                inset-0
                z-0
                translate-y-full
                bg-[#AA5605]
                transition-transform
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                group-hover/view-all:translate-y-0
              "
            />

            <span className="relative z-10">
              View All Courses
            </span>

            <span
              className="
                relative
                z-10
                flex
                h-6
                w-6
                items-center
                justify-center
                border
                border-[#C98A3D]/60
                transition-all
                duration-300
                group-hover/view-all:border-[#FFF9EF]/60
                group-hover/view-all:bg-[#FFF9EF]/10
              "
            >
              <ArrowUpRight
                className="
                  h-3.5
                  w-3.5
                  transition-transform
                  duration-300
                  group-hover/view-all:translate-x-0.5
                  group-hover/view-all:-translate-y-0.5
                "
                strokeWidth={1.5}
              />
            </span>
          </button>
        </motion.div>
      </div>

      {/* =================================================
          MOBILE STRIP CSS
      ================================================= */}

      <style>{`
        .courses-mobile-strip {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .courses-mobile-strip::-webkit-scrollbar {
          display: none;
        }

        .courses-mobile-item {
          width: calc(89% - 6px);
        }

        @media (min-width: 480px) and (max-width: 767px) {
          .courses-mobile-item {
            width: calc(84% - 6px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .courses-mobile-strip,
          .courses-mobile-strip * {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}