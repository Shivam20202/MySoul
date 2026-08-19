import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'

import {
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'

import {
  Swiper,
  SwiperSlide,
} from 'swiper/react'

import {
  Keyboard,
} from 'swiper/modules'

import 'swiper/css'

import { getAllVideos } from '../../services/videos.service'
import VideoCard from './VideoCard'


/* ============================================================
   FALLBACK
============================================================ */

function createFallbackVideos(
  sourceVideos = []
) {
  if (
    !Array.isArray(sourceVideos) ||
    sourceVideos.length === 0
  ) {
    return []
  }

  return sourceVideos
    .slice(0, 4)
    .map((video, index) => ({
      ...video,

      id:
        video?.id ||
        video?.youtubeId ||
        `video-${index}`,

      title:
        video?.title ||
        'Astrology Video',

      description:
        video?.description ||
        'Explore astrology, spirituality and meaningful insights for your journey.',
    }))
}


/* ============================================================
   ANIMATION
============================================================ */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 12,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}


/* ============================================================
   COMPONENT
============================================================ */

export default function Videos() {

  const [videos, setVideos] = useState([])

  const [loading, setLoading] = useState(true)

  const [activeIndex, setActiveIndex] =
    useState(0)

  const swiperRef =
    useRef(null)


  /* ==========================================================
     FETCH VIDEOS
  ========================================================== */

  useEffect(() => {

    let mounted = true

    getAllVideos()
      .then((data) => {

        if (!mounted) return

        setVideos(
          Array.isArray(data)
            ? data
            : []
        )

        setLoading(false)

      })
      .catch((error) => {

        console.error(
          'Failed to load videos:',
          error
        )

        if (mounted) {

          setVideos([])

          setLoading(false)

        }

      })

    return () => {
      mounted = false
    }

  }, [])


  /* ==========================================================
     VIDEOS
  ========================================================== */

  const displayVideos = useMemo(() => {

    if (!videos.length) {
      return []
    }

    return videos.length > 0
      ? videos
      : createFallbackVideos(videos)

  }, [videos])


  /* ==========================================================
     SWIPER
  ========================================================== */

  const handleSwiper = (swiper) => {

    swiperRef.current = swiper

    setActiveIndex(
      swiper.activeIndex || 0
    )

  }


  const handleSlideChange = (swiper) => {

    setActiveIndex(
      swiper.activeIndex || 0
    )

  }


  /* ==========================================================
     PREVIOUS
  ========================================================== */

  const handlePrevious = () => {

    if (!swiperRef.current) return

    swiperRef.current.slidePrev()

  }


  /* ==========================================================
     NEXT
  ========================================================== */

  const handleNext = () => {

    if (!swiperRef.current) return

    swiperRef.current.slideNext()

  }


  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <section
      id="videos"
      aria-labelledby="videos-heading"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#FBF6ED]
        py-8
        sm:py-10
        md:py-12
        lg:py-14
      "
    >

      {/* ======================================================
          BACKGROUND ORNAMENTS
      ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          -top-24
          h-[320px]
          w-[320px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-10
          top-14
          h-[220px]
          w-[220px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-48
          -left-44
          h-[340px]
          w-[340px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />


      {/* ======================================================
          CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[1440px]
        "
      >

        {/* ====================================================
            HEADER
        ==================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-60px',
          }}
          variants={fadeUp}
          className="
            flex
            flex-col
            items-center
            px-5
            text-center
            sm:px-6
            lg:px-10
          "
        >

          {/* Eyebrow */}

          <div
            className="
              mb-2.5
              flex
              items-center
              justify-center
              gap-3
            "
          >

            <span
              aria-hidden="true"
              className="
                h-px
                w-7
                bg-[#C98A3D]/60
                sm:w-9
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
                sm:text-[10px]
              "
            >
              Watch. Learn. Discover.
            </span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-7
                bg-[#C98A3D]/60
                sm:w-9
              "
            />

          </div>


          {/* Heading */}

          <h2
            id="videos-heading"
            className="
              max-w-[900px]
              font-playfair
              text-[30px]
              font-medium
              leading-[1.08]
              tracking-[-0.035em]
              text-[#432519]

              sm:text-[38px]

              md:text-[46px]

              lg:text-[52px]

              xl:text-[56px]
            "
          >
            Explore Our{' '}

            <span className="text-[#AA5605]">
              Latest Videos
            </span>
          </h2>


          {/* Description */}

          <p
            className="
              mt-2
              max-w-[760px]
              font-poppins
              text-[11px]
              leading-[1.6]
              text-[#765F50]

              sm:mt-2.5
              sm:text-[13px]

              md:text-sm
            "
          >
            Thoughtful astrology, spirituality and
            meditation insights — curated for your
            journey.
          </p>

        </motion.div>


        {/* ====================================================
            VIDEO CONTENT
        ==================================================== */}

        {loading && (

          <div
            className="
              mt-6
              grid
              grid-cols-1
              gap-4
              px-5

              sm:grid-cols-2
              sm:gap-5
              sm:px-6

              lg:grid-cols-3
              lg:px-10
            "
          >

            {[1, 2, 3].map((item) => (

              <div
                key={item}
                className="
                  h-[390px]
                  animate-pulse
                  border
                  border-[#C98A3D]/20
                  bg-[#F2E8D9]
                "
              />

            ))}

          </div>

        )}


        {/* ====================================================
            EMPTY
        ==================================================== */}

        {!loading &&
          displayVideos.length === 0 && (

            <div
              className="
                mx-5
                mt-6
                flex
                min-h-[200px]
                items-center
                justify-center
                border
                border-[#C98A3D]/20
                bg-[#F7EFE3]
                px-5
                text-center
                font-poppins
                text-sm
                text-[#765D4C]

                sm:mx-6

                lg:mx-10
              "
            >
              No videos available at
              the moment.
            </div>

        )}


        {/* ====================================================
            VIDEO CAROUSEL
        ==================================================== */}

        {!loading &&
          displayVideos.length > 0 && (

            <div
              className="
                relative
                mt-6

                sm:mt-7

                md:mt-8
              "
            >

              {/* =================================================
                  PREVIOUS ARROW
              ================================================= */}

              <button
                type="button"
                aria-label="Previous videos"
                onClick={handlePrevious}
                className="
                  videos-slider-arrow
                  videos-slider-arrow-left

                  absolute
                  left-1
                  top-1/2
                  z-20
                  hidden
                  h-9
                  w-9
                  -translate-y-1/2
                  items-center
                  justify-center
                  border
                  border-[#C98A3D]/50
                  bg-[#FFFDF8]/95
                  text-[#AA5605]
                  shadow-[0_5px_15px_rgba(76,42,20,0.08)]
                  transition-all
                  duration-300
                  hover:bg-[#AA5605]
                  hover:text-white
                  lg:flex
                "
              >
                <ArrowLeft
                  className="h-4 w-4"
                  strokeWidth={1.6}
                />
              </button>


              {/* =================================================
                  NEXT ARROW
              ================================================= */}

              <button
                type="button"
                aria-label="Next videos"
                onClick={handleNext}
                className="
                  videos-slider-arrow
                  videos-slider-arrow-right

                  absolute
                  right-1
                  top-1/2
                  z-20
                  hidden
                  h-9
                  w-9
                  -translate-y-1/2
                  items-center
                  justify-center
                  border
                  border-[#C98A3D]/50
                  bg-[#FFFDF8]/95
                  text-[#AA5605]
                  shadow-[0_5px_15px_rgba(76,42,20,0.08)]
                  transition-all
                  duration-300
                  hover:bg-[#AA5605]
                  hover:text-white
                  lg:flex
                "
              >
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.6}
                />
              </button>


              {/* =================================================
                  SLIDER
              ================================================= */}

              <div
                className="
                  w-full
                  overflow-hidden
                  px-5

                  sm:px-6

                  lg:px-10
                "
              >

                <Swiper
                  modules={[
                    Keyboard,
                  ]}
                  onSwiper={handleSwiper}
                  onSlideChange={
                    handleSlideChange
                  }
                  slidesPerView={2.12}
                  slidesPerGroup={1}
                  spaceBetween={10}
                  speed={550}
                  resistance
                  resistanceRatio={0.72}
                  grabCursor
                  keyboard={{
                    enabled: true,
                  }}
                  watchOverflow={false}
                  observer
                  observeParents
                  breakpoints={{

                    0: {
                      slidesPerView: 2.12,
                      spaceBetween: 9,
                    },

                    480: {
                      slidesPerView: 2.25,
                      spaceBetween: 11,
                    },

                    640: {
                      slidesPerView: 2.15,
                      spaceBetween: 16,
                    },

                    768: {
                      slidesPerView: 2.35,
                      spaceBetween: 18,
                    },

                    1024: {
                      slidesPerView: 3.15,
                      spaceBetween: 22,
                    },

                    1280: {
                      slidesPerView: 3.25,
                      spaceBetween: 24,
                    },

                    1440: {
                      slidesPerView: 3.35,
                      spaceBetween: 26,
                    },

                  }}
                  className="
                    !overflow-visible
                  "
                >

                  {displayVideos.map(
                    (
                      video,
                      index
                    ) => (

                      <SwiperSlide
                        key={
                          video.id ||
                          video.youtubeId ||
                          `video-${index}`
                        }
                        className="
                          !h-auto
                        "
                      >

                        <VideoCard
                          video={video}
                          index={index}
                        />

                      </SwiperSlide>

                    )
                  )}

                </Swiper>

              </div>

            </div>

          )}

      </div>


      {/* ======================================================
          UTILITY STYLES
      ====================================================== */}

      <style>{`

        .swiper-slide {
          height: auto;
        }


        @media (max-width: 639px) {

          .videos-slider-arrow {
            display: none !important;
          }

        }


        @media (min-width: 640px) and (max-width: 1023px) {

          .videos-slider-arrow-left {
            left: 7px;
          }

          .videos-slider-arrow-right {
            right: 7px;
          }

        }


        @media (min-width: 1024px) {

          .videos-slider-arrow {
            display: none !important;
          }

        }

      `}</style>

    </section>
  )
}