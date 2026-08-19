import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import mahakalen from '../../assets/images/about.png'
import bg1 from '../../assets/images/bg1.png'
import bg2 from '../../assets/images/bg2.png'
import bg3 from '../../assets/images/bg3.png'
import bg4 from '../../assets/images/bg4.png'
import bg5 from '../../assets/images/bg5.jpg'
import bg6 from '../../assets/images/bg6.jpg'

/* =========================================================
   GALLERY
========================================================= */

const GALLERY_IMAGES = [
  bg1,
  bg2,
  bg3,
  bg4,
  bg5,
  bg6,
]

const CENTER_IMAGE = mahakalen


/* =========================================================
   CAREER QUESTIONS
========================================================= */

const CAREER_QUESTIONS = [
  'Why isn’t my career moving despite working so hard?',
  'My colleagues are growing — why am I still stuck?',
  'Am I even in the right career or field?',
]


/* =========================================================
   ANIMATION
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: (i = 0) => ({
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
      delay: i * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}


/* =========================================================
   CREATOR
========================================================= */

export default function Creator() {
  return (
    <section
      id="creator"
      className="
        creator-section
        relative
        overflow-hidden
        bg-[#f7f3ed]
        py-10
        sm:py-14
        lg:py-16
      "
      aria-labelledby="creator-heading"
    >

      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
      >

        {/* Subtle warm center */}

        <div
          className="
            absolute
            left-1/2
            top-[35%]
            h-[620px]
            w-[620px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#D6A64B]/[0.035]
            blur-3xl
          "
        />

        {/* Bottom warmth */}

        <div
          className="
            absolute
            bottom-[-250px]
            left-1/2
            h-[420px]
            w-[900px]
            -translate-x-1/2
            rounded-full
            bg-[#C96A0D]/[0.025]
            blur-3xl
          "
        />

      </div>


      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-5
          sm:px-6
          lg:px-8
        "
      >

        <div
          className="
            grid
            items-center
            gap-8
            lg:grid-cols-2
            lg:gap-14
            xl:gap-18
          "
        >

          {/* =================================================
              LEFT — GALLERY
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: '-60px',
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative
              flex
              h-[365px]
              items-center
              justify-center
              sm:h-[430px]
              md:h-[480px]
            "
          >

            {/* =================================================
                IMAGE GRID
            ================================================== */}

            <div
              className="
                absolute
                inset-0
                grid
                grid-cols-3
                gap-2
                sm:gap-3
                md:gap-4
              "
            >

              {GALLERY_IMAGES.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.05,
                  }}
                  className="
                    creator-gallery-card
                    group
                    relative
                    overflow-hidden
                    rounded-[12px]
                    border
                    border-[#D6A64B]/45
                    bg-[#F5E8D5]
                    p-[3px]
                    shadow-[0_8px_22px_rgba(84,35,12,0.07)]
                  "
                >

                  <div
                    className="
                      relative
                      h-full
                      overflow-hidden
                      rounded-[9px]
                      bg-[#EFE0CB]
                    "
                  >

                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="
                        h-full
                        w-full
                        object-cover
                        opacity-[0.94]
                        saturate-[0.92]
                        transition-all
                        duration-700
                        group-hover:scale-[1.04]
                        group-hover:opacity-100
                        group-hover:saturate-100
                      "
                    />

                    {/* Subtle overlay */}

                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-[#54230C]/[0.12]
                        via-transparent
                        to-transparent
                      "
                    />

                    {/* Corner frame */}

                    <span
                      className="
                        absolute
                        left-2
                        top-2
                        h-4
                        w-4
                        rounded-tl-md
                        border-l
                        border-t
                        border-[#F0C77D]/75
                      "
                    />

                    <span
                      className="
                        absolute
                        right-2
                        top-2
                        h-4
                        w-4
                        rounded-tr-md
                        border-r
                        border-t
                        border-[#F0C77D]/75
                      "
                    />

                    <span
                      className="
                        absolute
                        bottom-2
                        left-2
                        h-4
                        w-4
                        rounded-bl-md
                        border-b
                        border-l
                        border-[#D6A64B]/55
                      "
                    />

                    <span
                      className="
                        absolute
                        bottom-2
                        right-2
                        h-4
                        w-4
                        rounded-br-md
                        border-b
                        border-r
                        border-[#D6A64B]/55
                      "
                    />

                  </div>

                </motion.div>
              ))}

            </div>


            {/* =================================================
                CENTER PORTRAIT
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative
                z-30
              "
            >

              <div className="relative">

                {/* =================================================
                    CLEAN PORTRAIT
                ================================================== */}

                <div
                  className="
                    relative
                    h-48
                    w-48
                    overflow-hidden
                    rounded-full
                    border-[5px]
                    border-[#D6A64B]
                    bg-[#F2E3CF]
                    shadow-[0_16px_38px_rgba(84,35,12,0.15)]
                    sm:h-56
                    sm:w-56
                    md:h-64
                    md:w-64
                  "
                >

                  <img
                    src={CENTER_IMAGE}
                    alt="Spiritual guru and founder of MySoul School"
                    loading="lazy"
                    className="
                      h-full
                      w-full
                      object-cover
                    "
                  />

                  {/* Very subtle warm image overlay */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                      rounded-full
                      bg-gradient-to-t
                      from-[#54230C]/[0.06]
                      via-transparent
                      to-[#F5D88A]/[0.05]
                    "
                  />

                </div>


                {/* =================================================
                    53+ YEARS BADGE
                ================================================== */}

                <motion.div
                  initial={{
                    opacity: 0,
                    x: -14,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.5,
                    duration: 0.4,
                  }}
                  className="
                    creator-floating-badge
                    absolute
                    -right-4
                    -top-2
                    z-40
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-[#D6A64B]/50
                    bg-[#FFF9EF]
                    px-3.5
                    py-2
                    shadow-[0_8px_20px_rgba(84,35,12,0.10)]
                  "
                >

                  <span
                    className="
                      h-2
                      w-2
                      rounded-full
                      bg-[#B85C12]
                    "
                  />

                  <span
                    className="
                      font-poppins
                      text-[10px]
                      font-semibold
                      text-[#54230C]
                    "
                  >
                    53+ Years
                  </span>

                </motion.div>


                {/* =================================================
                    TRUSTED GURU BADGE
                ================================================== */}

                <motion.div
                  initial={{
                    opacity: 0,
                    x: 14,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.6,
                    duration: 0.4,
                  }}
                  className="
                    creator-floating-badge
                    absolute
                    -bottom-2
                    -left-5
                    z-40
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-[#D6A64B]/50
                    bg-[#FFF9EF]
                    px-3.5
                    py-2
                    shadow-[0_8px_20px_rgba(84,35,12,0.10)]
                  "
                >

                  <span
                    className="
                      h-2
                      w-2
                      rounded-full
                      bg-[#B85C12]
                    "
                  />

                  <span
                    className="
                      font-poppins
                      text-[10px]
                      font-semibold
                      text-[#54230C]
                    "
                  >
                    Trusted Guru
                  </span>

                </motion.div>

              </div>

            </motion.div>

          </motion.div>


          {/* =================================================
              RIGHT — CONTENT
          ================================================== */}

          <div className="relative">

            {/* =================================================
                HEADING
            ================================================== */}

            <motion.h2
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              id="creator-heading"
              className="
                relative
                font-playfair
                text-[34px]
                font-semibold
                leading-[1.04]
                tracking-[-0.025em]
                text-[#54230C]
                sm:text-[42px]
                md:text-[48px]
              "
            >
              Meet{' '}

              <span className="text-[#B85C12]">
                Mehakleen Kaur
              </span>
            </motion.h2>


            {/* =================================================
                DIVIDER
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                scaleX: 0,
              }}
              whileInView={{
                opacity: 1,
                scaleX: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: 0.12,
              }}
              className="
                mt-3
                flex
                origin-left
                items-center
                gap-2.5
              "
            >

              <span
                className="
                  h-px
                  w-14
                  bg-gradient-to-r
                  from-[#B85C12]
                  to-[#B85C12]/15
                "
              />

              <span
                className="
                  h-[4px]
                  w-[4px]
                  rounded-full
                  bg-[#D6A64B]
                "
              />

              <span
                className="
                  h-px
                  w-20
                  bg-gradient-to-r
                  from-[#D6A64B]/45
                  to-transparent
                "
              />

            </motion.div>


            {/* =================================================
                INTRO
            ================================================== */}

            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                mt-4
                mb-5
                font-poppins
                text-[14px]
                leading-6
                text-[#765B48]
                sm:text-[15px]
                md:text-[16px]
              "
            >
              Over the years, I kept meeting people carrying
              the same quiet question.
            </motion.p>


            {/* =================================================
                QUESTIONS — EDITORIAL LIST
            ================================================== */}

            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                creator-question-list
                mb-5
                border-y
                border-[#D6A64B]/25
              "
            >

              {CAREER_QUESTIONS.map((question) => (
                <div
                  key={question}
                  className="
                    creator-question
                    group
                    relative
                    flex
                    items-center
                    border-b
                    border-[#D6A64B]/20
                    py-3.5
                    pl-5
                    last:border-b-0
                    sm:py-4
                    sm:pl-6
                  "
                >

                  {/* Editorial accent */}

                  <span
                    aria-hidden="true"
                    className="
                      absolute
                      left-0
                      top-1/2
                      h-5
                      w-[2px]
                      -translate-y-1/2
                      bg-[#D6A64B]/45
                      transition-all
                      duration-300
                      group-hover:h-7
                      group-hover:bg-[#B85C12]
                    "
                  />

                  <p
                    className="
                      font-poppins
                      text-[13px]
                      font-medium
                      leading-5.5
                      text-[#76502F]
                      transition-colors
                      duration-300
                      group-hover:text-[#54230C]
                      sm:text-[14px]
                      md:text-[15px]
                    "
                  >
                    {question}
                  </p>

                </div>
              ))}

            </motion.div>


            {/* =================================================
                MAIN PARAGRAPH
            ================================================== */}

            <motion.p
              variants={fadeUp}
              custom={2.5}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                mb-4
                font-poppins
                text-[12.5px]
                leading-5.5
                text-[#765B48]
                sm:text-[13px]
                md:text-sm
              "
            >
              Most of them weren’t looking for another
              general prediction. They simply wanted one
              clear answer: Why is this happening to me—and
              when will things change? Your hard work is not
              the problem. Your direction and timing are.
              And your Kundli can reveal the answers to both.
            </motion.p>


            {/* =================================================
                HIGHLIGHT
            ================================================== */}

            <motion.div
              variants={fadeUp}
              custom={2.7}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                relative
                mb-4
                overflow-hidden
                rounded-[4px]
                border
                border-[#D6A64B]/40
                bg-[#F4E1C5]/55
                px-4
                py-3
                shadow-[0_6px_18px_rgba(84,35,12,0.04)]
                sm:px-5
                sm:py-3.5
              "
            >

              <span
                className="
                  absolute
                  bottom-0
                  left-0
                  top-0
                  w-[3px]
                  bg-[#B85C12]
                "
              />

              <p
                className="
                  font-poppins
                  text-[12.5px]
                  font-semibold
                  leading-5.5
                  text-[#54230C]
                  sm:text-[13px]
                  md:text-sm
                "
              >
                Your hard work is not the problem.
                <span className="text-[#B85C12]">
                  {' '}Your direction and timing are.
                </span>
              </p>

            </motion.div>


            {/* =================================================
                MORE CONTENT
            ================================================== */}

            <motion.p
              variants={fadeUp}
              custom={2.8}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                mb-3
                font-poppins
                text-[12.5px]
                leading-5.5
                text-[#765B48]
                sm:text-[13px]
                md:text-sm
              "
            >
              That’s why I created the{' '}
              <strong className="font-semibold text-[#54230C]">
                MySoul Career Success Kundli
              </strong>
              {' '}— to help you understand your career
              patterns, identify stronger periods and make
              more informed professional decisions.
            </motion.p>


            {/* =================================================
                HINDI STATEMENT
            ================================================== */}

            <motion.p
              variants={fadeUp}
              custom={2.9}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                mb-5
                font-poppins
                text-[12.5px]
                font-medium
                leading-5.5
                text-[#B85C12]
                sm:text-[13px]
                md:text-sm
              "
            >
              Aapki Kundli ko yahan seriously liya jaata hai.
            </motion.p>


            {/* =================================================
                BUTTONS
            ================================================== */}

            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              className="
                flex
                w-full
                flex-nowrap
                items-center
                gap-3
              "
            >

              {/* =================================================
                  PRIMARY BUTTON
              ================================================== */}

              <button
                type="button"
                className="
                  creator-primary-btn
                  group/primary
                  relative
                  inline-flex
                  h-11
                  min-w-0
                  flex-[1.25]
                  cursor-pointer
                  items-center
                  justify-center
                  gap-2
                  overflow-hidden
                  rounded-none
                  border
                  border-[#E5B65C]
                  bg-gradient-to-r
                  from-[#AA5605]
                  via-[#C96A0D]
                  to-[#D7691B]
                  px-4
                  font-poppins
                  text-[10px]
                  font-bold
                  whitespace-nowrap
                  text-white
                  shadow-[0_6px_18px_rgba(170,86,5,0.14)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_10px_24px_rgba(170,86,5,0.20)]
                  active:translate-y-0
                  sm:h-12
                  sm:flex-none
                  sm:px-6
                  sm:text-xs
                "
              >

                {/* Inner border */}

                <span
                  className="
                    pointer-events-none
                    absolute
                    inset-[2px]
                    rounded-none
                    border
                    border-white/20
                  "
                />

                {/* Shine */}

                <span
                  className="
                    pointer-events-none
                    absolute
                    inset-y-[-40%]
                    left-[-40%]
                    w-[25%]
                    rotate-[20deg]
                    bg-white/45
                    transition-transform
                    duration-700
                    group-hover/primary:translate-x-[550%]
                  "
                />

                <span className="relative z-10">
                  Book a Consultation
                </span>

                <ArrowRight
                  className="
                    relative
                    z-10
                    h-3.5
                    w-3.5
                    shrink-0
                    transition-transform
                    duration-300
                    group-hover/primary:translate-x-1
                    sm:h-4
                    sm:w-4
                  "
                />

              </button>


              {/* =================================================
                  SECONDARY BUTTON
              ================================================== */}

              <button
                type="button"
                className="
                  creator-learn-btn
                  group/learn
                  relative
                  inline-flex
                  h-11
                  min-w-0
                  flex-1
                  cursor-pointer
                  items-center
                  justify-center
                  gap-1.5
                  overflow-hidden
                  rounded-none
                  border
                  border-[#AA5605]/45
                  bg-[#FFF9EF]
                  px-4
                  font-poppins
                  text-[10px]
                  font-semibold
                  whitespace-nowrap
                  text-[#54230C]
                  shadow-[0_4px_14px_rgba(84,35,12,0.04)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#AA5605]
                  hover:bg-[#F8EAD7]
                  hover:text-[#AA5605]
                  hover:shadow-[0_8px_20px_rgba(84,35,12,0.08)]
                  active:translate-y-0
                  sm:h-12
                  sm:flex-none
                  sm:px-7
                  sm:text-xs
                "
              >

                {/* Inner border */}

                <span
                  className="
                    pointer-events-none
                    absolute
                    inset-[2px]
                    rounded-none
                    border
                    border-[#D6A64B]/15
                  "
                />

                {/* Shine */}

                <span
                  className="
                    pointer-events-none
                    absolute
                    inset-y-[-40%]
                    left-[-50%]
                    w-[30%]
                    rotate-[20deg]
                    bg-[#D6A64B]/15
                    transition-transform
                    duration-700
                    group-hover/learn:translate-x-[550%]
                  "
                />

                <span className="relative z-10">
                  Learn More
                </span>

                <ArrowRight
                  className="
                    relative
                    z-10
                    h-3
                    w-3
                    opacity-0
                    -translate-x-2
                    transition-all
                    duration-300
                    group-hover/learn:translate-x-0
                    group-hover/learn:opacity-100
                    sm:h-3.5
                    sm:w-3.5
                  "
                />

              </button>

            </motion.div>

          </div>

        </div>

      </div>


      {/* =====================================================
          COMPONENT STYLES
      ====================================================== */}

      <style>{`

        /* =====================================================
           SECTION
        ====================================================== */

        .creator-section {
          isolation: isolate;
        }


        /* =====================================================
           GALLERY HOVER
        ====================================================== */

        .creator-gallery-card {
          transition:
            transform 400ms ease,
            border-color 400ms ease,
            box-shadow 400ms ease;
        }

        .creator-gallery-card:hover {
          transform: translateY(-3px);

          border-color:
            rgba(184,92,18,0.65);

          box-shadow:
            0 14px 28px
            rgba(84,35,12,0.11);
        }


        /* =====================================================
           BADGES
        ====================================================== */

        .creator-floating-badge {
          transition:
            transform 300ms ease,
            box-shadow 300ms ease;
        }

        .creator-floating-badge:hover {
          transform: translateY(-3px);

          box-shadow:
            0 12px 26px
            rgba(84,35,12,0.14);
        }


        /* =====================================================
           EDITORIAL QUESTIONS
        ====================================================== */

        .creator-question {
          transition:
            background 300ms ease,
            border-color 300ms ease;
        }

        .creator-question:hover {
          background:
            rgba(247,235,221,0.45);
        }

        .creator-question-list {
          overflow: hidden;
        }


        /* =====================================================
           PRIMARY BUTTON
        ====================================================== */

        .creator-primary-btn::before {
          content: "";

          position: absolute;

          inset: 0;
          left: -100%;

          width: 55%;

          background: linear-gradient(
            105deg,
            transparent 15%,
            rgba(255,255,255,0.05) 35%,
            rgba(255,245,211,0.45) 50%,
            rgba(255,255,255,0.05) 65%,
            transparent 85%
          );

          transform: skewX(-20deg);

          transition:
            left 650ms
            cubic-bezier(.22,1,.36,1);

          pointer-events: none;

          z-index: 1;
        }

        .creator-primary-btn:hover::before {
          left: 145%;
        }


        /* =====================================================
           SECONDARY BUTTON
        ====================================================== */

        .creator-learn-btn::before {
          content: "";

          position: absolute;

          inset: 0;
          left: -100%;

          width: 55%;

          background: linear-gradient(
            105deg,
            transparent 15%,
            rgba(255,255,255,0.02) 35%,
            rgba(214,166,75,0.20) 50%,
            rgba(255,255,255,0.02) 65%,
            transparent 85%
          );

          transform: skewX(-20deg);

          transition:
            left 650ms
            cubic-bezier(.22,1,.36,1);

          pointer-events: none;

          z-index: 1;
        }

        .creator-learn-btn:hover::before {
          left: 145%;
        }


        /* =====================================================
           FOCUS
        ====================================================== */

        .creator-primary-btn:focus-visible,
        .creator-learn-btn:focus-visible {
          outline: none;

          box-shadow:
            0 0 0 3px
            rgba(184,92,18,0.18),
            0 10px 26px
            rgba(84,35,12,0.10);
        }


        /* =====================================================
           MOBILE
        ====================================================== */

        @media (max-width: 767px) {

          .creator-section {
            padding-top: 2.5rem;
            padding-bottom: 3rem;
          }

          .creator-floating-badge {
            transform: scale(0.88);
          }

          .creator-floating-badge:hover {
            transform:
              scale(0.88)
              translateY(-3px);
          }

          .creator-question:hover {
            background:
              rgba(247,235,221,0.45);
          }

        }


        /* =====================================================
           SMALL MOBILE
        ====================================================== */

        @media (max-width: 480px) {

          .creator-gallery-card {
            border-radius: 10px;
            padding: 2px;
          }

          .creator-floating-badge {
            padding-left: 10px;
            padding-right: 10px;
          }

          .creator-section {
            padding-top: 2rem;
            padding-bottom: 2.5rem;
          }

        }


        /* =====================================================
           VERY SMALL DEVICES
        ====================================================== */

        @media (max-width: 360px) {

          .creator-primary-btn,
          .creator-learn-btn {
            padding-left: 8px;
            padding-right: 8px;
            font-size: 9px;
          }

          .creator-primary-btn {
            gap: 4px;
          }

          .creator-primary-btn svg {
            width: 12px;
            height: 12px;
          }

        }


        /* =====================================================
           REDUCED MOTION
        ====================================================== */

        @media (prefers-reduced-motion: reduce) {

          .creator-section *,
          .creator-section {
            scroll-behavior: auto !important;

            animation-duration:
              0.01ms !important;

            transition-duration:
              0.01ms !important;
          }

        }

      `}</style>

    </section>
  )
}