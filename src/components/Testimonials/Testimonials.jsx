import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Keyboard } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

import {
  getAllTestimonials,
} from '../../services/testimonials.service'

import TestimonialCard from './TestimonialCard'

const AUTOPLAY_DELAY = 5000

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)

  const swiperRef = useRef(null)
  const autoplayRef = useRef(null)

  /* =========================================================
     LOAD TESTIMONIALS
  ========================================================= */

  useEffect(() => {
    let mounted = true

    getAllTestimonials()
      .then((data) => {
        if (!mounted) return

        setTestimonials(
          Array.isArray(data)
            ? data
            : []
        )
      })
      .catch((error) => {
        console.error(
          'Failed to load testimonials:',
          error
        )

        if (mounted) {
          setTestimonials([])
        }
      })

    return () => {
      mounted = false
    }
  }, [])

  /* =========================================================
     AUTOPLAY
  ========================================================= */

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(
        autoplayRef.current
      )
    }

    if (testimonials.length <= 1) {
      return
    }

    autoplayRef.current = setInterval(() => {
      if (
        swiperRef.current &&
        !swiperRef.current.destroyed
      ) {
        swiperRef.current.slideNext()
      }
    }, AUTOPLAY_DELAY)
  }, [testimonials.length])

  useEffect(() => {
    startAutoplay()

    return () => {
      if (autoplayRef.current) {
        clearInterval(
          autoplayRef.current
        )
      }
    }
  }, [startAutoplay])

  const pauseAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(
        autoplayRef.current
      )
    }
  }

  const resumeAutoplay = () => {
    startAutoplay()
  }

  /* =========================================================
     MOVE SELECTED CARD TO CENTER
  ========================================================= */

  const moveToCenter = useCallback(
    (index) => {
      if (
        !swiperRef.current ||
        swiperRef.current.destroyed
      ) {
        return
      }

      /*
       * slideToLoop() is important here because
       * the carousel uses loop mode.
       *
       * This means clicking any card will select
       * the original testimonial instead of a
       * duplicated Swiper slide.
       */

      swiperRef.current.slideToLoop(
        index,
        650
      )

      setActiveIndex(index)

      pauseAutoplay()

      /*
       * Restart autoplay after the
       * interaction has settled.
       */

      window.setTimeout(() => {
        startAutoplay()
      }, 700)
    },
    [startAutoplay]
  )

  /* =========================================================
     DOT NAVIGATION
  ========================================================= */

  const handleDotClick = (index) => {
    moveToCenter(index)
  }

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#F9F3E9]

        py-11

        sm:py-13

        md:py-16

        lg:py-[70px]
      "
    >

      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
      >
        {/* Top-right rings */}

        <div
          className="
            absolute
            -right-[155px]
            -top-[175px]
            h-[430px]
            w-[430px]
            rounded-full
            border
            border-[#C98A3D]/10
          "
        />

        <div
          className="
            absolute
            -right-[95px]
            -top-[115px]
            h-[315px]
            w-[315px]
            rounded-full
            border
            border-[#C98A3D]/[0.07]
          "
        />

        {/* Bottom-left ring */}

        <div
          className="
            absolute
            -bottom-[260px]
            -left-[210px]
            h-[440px]
            w-[440px]
            rounded-full
            border
            border-[#C98A3D]/[0.06]
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1320px]
          px-5

          sm:px-6

          lg:px-8
        "
      >

        {/* ===================================================
            HEADER
        =================================================== */}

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
            margin: '-80px',
          }}
          transition={{
            duration: 0.6,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
          className="
            mx-auto
            mb-8
            max-w-[760px]
            text-center

            sm:mb-10

            md:mb-11
          "
        >

          {/* Eyebrow */}

          <div
            className="
              mb-3
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span
              className="
                h-px
                w-8
                bg-[#AA5605]/40

                sm:w-11
              "
            />

            <span
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#AA5605]
              "
            >
              Student Experiences
            </span>

            <span
              className="
                h-px
                w-8
                bg-[#AA5605]/40

                sm:w-11
              "
            />
          </div>

          {/* Heading */}

          <h2
            id="testimonials-heading"
            className="
              font-playfair
              text-[34px]
              font-medium
              leading-[1.08]
              tracking-[-0.035em]
              text-[#432519]

              sm:text-[40px]

              md:text-[46px]

              lg:text-[50px]
            "
          >
            What Our{' '}
            <span className="text-[#AA5605]">
              Students Say
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-3
              max-w-[650px]
              font-poppins
              text-[11px]
              leading-[1.7]
              text-[#725F51]

              sm:text-[13px]

              md:text-[14px]
            "
          >
            Real journeys, meaningful learning,
            and transformations shaped by MySoul
            School.
          </p>
        </motion.div>

        {/* ===================================================
            CAROUSEL
        =================================================== */}

        {testimonials.length > 0 ? (
          <motion.div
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
              margin: '-60px',
            }}
            transition={{
              duration: 0.65,
              delay: 0.08,
            }}
            className="
              mx-auto
              w-full
              max-w-[1240px]
            "
            onMouseEnter={pauseAutoplay}
            onMouseLeave={resumeAutoplay}
            onTouchStart={pauseAutoplay}
            onTouchEnd={resumeAutoplay}
          >

            <Swiper
              modules={[
                Pagination,
                Keyboard,
              ]}
              centeredSlides
              centerInsufficientSlides={false}
              grabCursor
              loop={
                testimonials.length > 2
              }
              speed={650}
              keyboard={{
                enabled: true,
              }}
              watchOverflow
              observer
              observeParents

              /*
               * Important:
               *
               * Mobile deliberately uses more than
               * one slide so both neighboring cards
               * remain visible.
               */

              slidesPerView={1.18}
              spaceBetween={14}

              pagination={{
                clickable: true,
                el: '.testimonial-pagination',
              }}

              breakpoints={{
                /*
                 * Mobile
                 *
                 * Center card + small left/right
                 * portions visible.
                 */

                0: {
                  slidesPerView: 1.38,
                  spaceBetween: 10,
                },

                /*
                 * Larger phones
                 */

                480: {
                  slidesPerView: 1.42,
                  spaceBetween: 12,
                },

                /*
                 * Small tablets
                 */

                640: {
                  slidesPerView: 1.65,
                  spaceBetween: 18,
                },

                /*
                 * Tablet
                 */

                768: {
                  slidesPerView: 2.15,
                  spaceBetween: 20,
                },

                /*
                 * Desktop
                 *
                 * Three complete cards.
                 */

                1024: {
                  slidesPerView: 3,
                  spaceBetween: 22,
                },

                1280: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
              }}

              onSwiper={(swiper) => {
                swiperRef.current =
                  swiper
              }}

              onSlideChange={(swiper) => {
                setActiveIndex(
                  swiper.realIndex
                )
              }}

              className="
                testimonial-swiper
                !overflow-visible
                !px-1
                !pb-2
                !pt-2
              "
            >

              {testimonials.map(
                (
                  testimonial,
                  index
                ) => (
                  <SwiperSlide
                    key={
                      testimonial.id ??
                      index
                    }
                    className="
                      !h-auto
                    "
                  >
                    {({ isActive }) => (
                      <TestimonialCard
                        testimonial={
                          testimonial
                        }
                        isActive={
                          isActive
                        }
                        onClick={() =>
                          moveToCenter(
                            index
                          )
                        }
                      />
                    )}
                  </SwiperSlide>
                )
              )}

            </Swiper>

            {/* =================================================
                PAGINATION
            ================================================= */}

            {testimonials.length > 1 && (
              <div
                className="
                  testimonial-pagination
                  mt-5
                  flex
                  min-h-[10px]
                  items-center
                  justify-center
                  gap-1.5
                "
                aria-label="Testimonial pagination"
              />
            )}

          </motion.div>
        ) : (
          <div
            className="
              flex
              min-h-[180px]
              items-center
              justify-center
            "
          >
            <p
              className="
                font-poppins
                text-sm
                text-[#6B584B]/60
              "
            >
              Loading student stories...
            </p>
          </div>
        )}
      </div>

      {/* =====================================================
          SWIPER STYLING
      ===================================================== */}

      <style>{`

        /*
         * -----------------------------------------------
         * CARD TRANSITIONS
         * -----------------------------------------------
         */

        .testimonial-swiper
          .swiper-slide {
          height: auto;
          transition:
            opacity 500ms ease,
            transform 500ms
              cubic-bezier(
                0.22,
                1,
                0.36,
                1
              );
        }

        /*
         * Desktop side cards
         */

        @media (min-width: 1024px) {

          .testimonial-swiper
            .swiper-slide:not(.swiper-slide-active) {
            opacity: 0.52;
            transform: scale(0.94);
          }

          .testimonial-swiper
            .swiper-slide-active {
            opacity: 1;
            transform: scale(1);
          }

        }

        /*
         * Tablet
         */

        @media
          (min-width: 640px)
          and (max-width: 1023px) {

          .testimonial-swiper
            .swiper-slide:not(.swiper-slide-active) {
            opacity: 0.68;
            transform: scale(0.96);
          }

          .testimonial-swiper
            .swiper-slide-active {
            opacity: 1;
            transform: scale(1);
          }

        }

        /*
         * Mobile
         *
         * Keep neighboring cards visible but
         * don't make them too faded.
         */

        @media (max-width: 639px) {

          .testimonial-swiper
            .swiper-slide {
            opacity: 0.48;
            transform: scale(0.91);
          }

          .testimonial-swiper
            .swiper-slide-active {
            opacity: 1;
            transform: scale(1);
          }

        }

        /*
         * -----------------------------------------------
         * PAGINATION
         * -----------------------------------------------
         */

        .testimonial-pagination
          .swiper-pagination-bullet {

          width: 6px;
          height: 6px;

          margin: 0 !important;

          border-radius: 999px;

          background: #C98A3D;

          opacity: 0.22;

          transition:
            width 300ms ease,
            opacity 300ms ease,
            background 300ms ease;

          cursor: pointer;
        }

        .testimonial-pagination
          .swiper-pagination-bullet:hover {
          opacity: 0.55;
        }

        .testimonial-pagination
          .swiper-pagination-bullet-active {

          width: 26px;

          opacity: 1;

          background: #AA5605;
        }

        /*
         * -----------------------------------------------
         * REDUCE SIDE PEEK ON VERY SMALL DEVICES
         * -----------------------------------------------
         */

        @media (max-width: 380px) {

          .testimonial-swiper {
            padding-left: 2px;
            padding-right: 2px;
          }

        }

      `}</style>
    </section>
  )
}