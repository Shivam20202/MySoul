import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'


/* ============================================================
   BLOG DATA
============================================================ */

const blogPosts = [
  {
    id: 1,
    title: 'The Power of Gemstones in Vedic Astrology',
    description:
      'Discover how the right gemstone can strengthen planetary energies and transform your life path.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBJmOcO8d1z9zDgIFAuiXmycvYquG0SM35-rN2DwnpnQ&s=10',
  },

  {
    id: 2,
    title: 'Understanding Your Kundli: A Beginner’s Guide',
    description:
      'Learn how birth charts, houses, and planetary positions shape your unique cosmic blueprint.',
    image:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=85',
  },

  {
    id: 3,
    title: '5 Powerful Mantras for Daily Peace and Prosperity',
    description:
      'Explore ancient mantras that calm the mind, invite abundance, and deepen spiritual practice.',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85',
  },
]


/* ============================================================
   BLOG CARD
============================================================ */

function BlogCard({
  post,
  index = 0,
}) {
  const blogUrl = `/blog/${post.slug ?? post.id}`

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
        margin: '-50px',
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        relative
        h-full
        w-full
        overflow-hidden

        rounded-none

        border-[1.5px]
        border-[#D39A4D]/65

        ring-1
        ring-[#E8C991]/55
        ring-offset-[2px]
        ring-offset-[#FFF9F0]

        bg-[#FFFDF8]

        shadow-[0_8px_26px_rgba(70,38,15,0.055)]

        transition-all
        duration-500

        hover:-translate-y-1
        hover:border-[#C98A3D]/90
        hover:ring-[#D9A85E]/65
        hover:shadow-[0_16px_36px_rgba(70,38,15,0.11)]
      "
    >

      {/* ======================================================
          IMAGE
      ====================================================== */}

      <Link
        to={blogUrl}
        aria-label={`Read ${post.title}`}
        className="
          relative
          block
          aspect-[1.18/1]
          w-full
          overflow-hidden
          bg-[#3A1E10]

          sm:aspect-[1.20/1]

          md:aspect-[1.16/1]

          lg:aspect-[1.10/1]

          xl:aspect-[1.12/1]
        "
      >

        {/* Fallback background */}

        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-[#3B1F11]
            via-[#77401D]
            to-[#C56A16]
          "
        />


        {/* Image */}

        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="
            relative
            z-[1]
            h-full
            w-full
            object-cover

            transition-transform
            duration-700
            ease-out

            group-hover:scale-[1.045]
          "
          onError={(event) => {
            event.currentTarget.style.opacity = '0'
          }}
        />


        {/* ==================================================
            DARK EDITORIAL GRADIENT
        ================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            z-[2]

            bg-gradient-to-t
            from-[#211006]
            via-[#211006]/65
            via-[55%]
            to-transparent
          "
        />


        {/* ==================================================
            WARM SUBTLE TINT
        ================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            z-[2]

            bg-gradient-to-br
            from-[#AA5605]/[0.04]
            via-transparent
            to-[#241107]/[0.16]

            transition-opacity
            duration-500

            group-hover:opacity-90
          "
        />

      </Link>


      {/* ======================================================
          CARD CONTENT
      ====================================================== */}

      <div
        className="
          absolute
          inset-x-0
          bottom-0
          z-[4]

          flex
          flex-col

          px-5
          pb-5
          pt-10

          sm:px-5
          sm:pb-6

          md:px-6
          md:pb-6

          lg:px-6
          lg:pb-6

          xl:px-7
          xl:pb-6
        "
      >

        {/* ==================================================
            TITLE
        ================================================== */}

        <Link
          to={blogUrl}
          className="
            block
            w-fit
          "
        >
          <h3
            className="
              max-w-[500px]

              font-playfair
              text-[20px]
              font-semibold
              leading-[1.13]
              tracking-[-0.018em]

              text-white

              transition-colors
              duration-300

              group-hover:text-[#F1C777]

              sm:text-[21px]

              md:text-[22px]

              lg:text-[23px]

              xl:text-[25px]
            "
          >
            {post.title}
          </h3>
        </Link>


        {/* ==================================================
            DESCRIPTION
        ================================================== */}

        <p
          className="
            mt-2
            max-w-[500px]
            line-clamp-2

            font-poppins
            text-[10px]
            leading-[1.55]

            text-white/75

            sm:text-[10.5px]

            md:text-[11px]

            lg:text-[11.5px]

            xl:text-[12px]
          "
        >
          {post.description}
        </p>


        {/* ==================================================
            READ MORE BUTTON
            LEFT ALIGNED
        ================================================== */}

        <div
          className="
            mt-4
            flex
            w-full
            justify-centre
          "
        >

          <Link
            to={blogUrl}
            className="
              group/read

              inline-flex
              h-[34px]
              min-w-[116px]

              items-center
              justify-center
              gap-2

              border
              border-[#DDA945]

              bg-[#AA5605]

              px-4

              font-poppins
              text-[8px]
              font-semibold
              uppercase
              tracking-[0.18em]

              text-[#FFF9F0]

              shadow-[0_5px_14px_rgba(50,25,8,0.18)]

              transition-all
              duration-300

              hover:-translate-y-[1px]
              hover:border-[#F1C777]
              hover:bg-[#D7691B]
              hover:shadow-[0_8px_20px_rgba(50,25,8,0.24)]

              active:translate-y-0

              sm:h-[36px]
              sm:min-w-[122px]
              sm:px-4.5
              sm:text-[9px]
            "
          >

            <span>
              Read More
            </span>

            <ArrowRight
              className="
                h-3.5
                w-3.5

                transition-transform
                duration-300

                group-hover/read:translate-x-1
              "
              strokeWidth={1.7}
            />

          </Link>

        </div>

      </div>


      {/* ======================================================
          INNER BORDER
      ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[1px]
          z-[5]

          rounded-none

          border
          border-white/10

          transition-colors
          duration-500

          group-hover:border-white/20
        "
      />

    </motion.article>
  )
}


/* ============================================================
   BLOG SECTION
============================================================ */

export default function Blog() {

  /* ==========================================================
     CAROUSEL REF
  ========================================================== */

  const scrollRef = useRef(null)


  /* ==========================================================
     RIGHT FADE STATE
  ========================================================== */

  const [showRightFade, setShowRightFade] =
    useState(false)


  /* ==========================================================
     CHECK CAROUSEL POSITION
  ========================================================== */

  const updateScrollState = () => {

    const container =
      scrollRef.current

    if (!container) {
      return
    }


    const maxScroll =
      container.scrollWidth -
      container.clientWidth


    const hasMoreContent =
      container.scrollLeft <
      maxScroll - 4


    setShowRightFade(
      hasMoreContent
    )
  }


  /* ==========================================================
     INITIAL + RESIZE + SCROLL LISTENERS
  ========================================================== */

  useEffect(() => {

    const container =
      scrollRef.current

    if (!container) {
      return
    }


    updateScrollState()


    container.addEventListener(
      'scroll',
      updateScrollState,
      {
        passive: true,
      }
    )


    window.addEventListener(
      'resize',
      updateScrollState
    )


    return () => {

      container.removeEventListener(
        'scroll',
        updateScrollState
      )

      window.removeEventListener(
        'resize',
        updateScrollState
      )

    }

  }, [])


  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <section
      id="blogs"
      className="
        relative
        w-full
        overflow-hidden

        bg-[#FFF9F0]

        py-7

        sm:py-8

        md:py-9

        lg:py-11

        xl:py-12
      "
    >

      {/* ======================================================
          BACKGROUND DECORATION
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

        {/* ====================================================
            TOP RIGHT CELESTIAL RINGS
        ==================================================== */}

        <div
          className="
            absolute

            -right-[190px]
            -top-[185px]

            h-[450px]
            w-[450px]

            rounded-full

            border
            border-[#C98A3D]/[0.075]
          "
        />

        <div
          className="
            absolute

            -right-[70px]
            -top-[65px]

            h-[285px]
            w-[285px]

            rounded-full

            border
            border-[#C98A3D]/[0.055]
          "
        />

        <div
          className="
            absolute

            right-[55px]
            top-[55px]

            h-[125px]
            w-[125px]

            rounded-full

            border
            border-[#C98A3D]/[0.045]
          "
        />


        {/* ====================================================
            BOTTOM LEFT CELESTIAL RINGS
        ==================================================== */}

        <div
          className="
            absolute

            -bottom-[270px]
            -left-[205px]

            h-[450px]
            w-[450px]

            rounded-full

            border
            border-[#C98A3D]/[0.055]
          "
        />

        <div
          className="
            absolute

            -bottom-[160px]
            -left-[105px]

            h-[270px]
            w-[270px]

            rounded-full

            border
            border-[#C98A3D]/[0.04]
          "
        />

      </div>


      {/* ======================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          z-10

          mx-auto
          w-full
          max-w-[1320px]

          px-5

          sm:px-7

          md:px-9

          lg:px-10

          xl:px-12
        "
      >

        {/* ====================================================
            HEADER
        ==================================================== */}

        <div
          className="
            relative
            w-full
          "
        >

          {/* ==================================================
              DESKTOP + TABLET HEADER
          ================================================== */}

          <div
            className="
              hidden
              sm:flex

              items-center

              md:items-start

              lg:items-center
            "
          >

            {/* =================================================
                HEADING AREA
            ================================================= */}

            <div
              className="
                min-w-0
                flex-1

                text-left

                lg:text-center
              "
            >

              <h2
                className="
                  font-playfair
                  font-semibold

                  tracking-[-0.035em]

                  text-[#40291D]

                  text-[38px]
                  leading-[1.04]

                  md:text-[42px]

                  lg:text-[49px]

                  xl:text-[54px]
                "
              >
                Latest from Our{' '}

                <span
                  className="
                    text-[#AA5605]
                  "
                >
                  Blog
                </span>
              </h2>


              {/* =================================================
                  DECORATIVE DIVIDER
              ================================================= */}

              <div
                aria-hidden="true"
                className="
                  mt-2

                  flex
                  items-center

                  justify-start

                  gap-3

                  lg:justify-center
                "
              >

                <span
                  className="
                    h-px
                    w-8
                    bg-[#C98A3D]/60
                  "
                />

                <span
                  className="
                    h-[7px]
                    w-[7px]

                    rotate-45

                    bg-[#B96819]
                  "
                />

                <span
                  className="
                    h-px
                    w-8
                    bg-[#C98A3D]/60
                  "
                />

              </div>


              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <p
                className="
                  mt-2

                  max-w-[700px]

                  font-poppins
                  text-[11px]
                  leading-[1.55]

                  text-[#6E5C50]

                  md:text-[12px]

                  lg:mx-auto
                  lg:text-[13px]

                  xl:text-[14px]
                "
              >
                Insights, guides, and wisdom for astrology,
                spirituality, and everyday living.
              </p>

            </div>


            {/* =================================================
                VIEW ALL BLOGS
            ================================================= */}

            <div
              className="
                ml-5
                flex
                shrink-0
                items-start

                md:pt-1

                lg:ml-8
                lg:items-center
                lg:pt-0
              "
            >

              <Link
                to="/blogs"
                className="
                  group

                  inline-flex

                  h-[41px]

                  items-center
                  justify-center

                  gap-2

                  border
                  border-[#B96819]/60

                  bg-[#FFFDF8]

                  px-4

                  font-poppins
                  text-[8px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]

                  text-[#984B09]

                  shadow-[0_5px_18px_rgba(130,70,20,0.04)]

                  transition-all
                  duration-300

                  hover:border-[#AA5605]
                  hover:bg-[#AA5605]
                  hover:text-white

                  md:h-[43px]
                  md:px-5

                  lg:h-[46px]

                  xl:h-[48px]
                "
              >

                <span>
                  View All Blogs
                </span>

                <ArrowRight
                  className="
                    h-4
                    w-4

                    transition-transform
                    duration-300

                    group-hover:translate-x-1
                  "
                  strokeWidth={1.7}
                />

              </Link>

            </div>

          </div>


          {/* ==================================================
              MOBILE HEADER
          ================================================== */}

          <div
            className="
              flex
              flex-col
              items-center

              sm:hidden
            "
          >

            <h2
              className="
                text-center

                font-playfair
                text-[31px]
                font-semibold
                leading-[1.05]
                tracking-[-0.035em]

                text-[#40291D]
              "
            >
              Latest from Our{' '}

              <span
                className="
                  text-[#AA5605]
                "
              >
                Blog
              </span>
            </h2>


            {/* =================================================
                MOBILE DIVIDER
            ================================================= */}

            <div
              aria-hidden="true"
              className="
                mt-2

                flex
                items-center
                justify-center

                gap-2.5
              "
            >

              <span
                className="
                  h-px
                  w-7
                  bg-[#C98A3D]/60
                "
              />

              <span
                className="
                  h-[7px]
                  w-[7px]

                  rotate-45

                  bg-[#B96819]
                "
              />

              <span
                className="
                  h-px
                  w-7
                  bg-[#C98A3D]/60
                "
              />

            </div>


            {/* =================================================
                MOBILE DESCRIPTION
            ================================================= */}

            <p
              className="
                mt-2

                max-w-[340px]

                text-center

                font-poppins
                text-[10px]
                leading-[1.55]

                text-[#6E5C50]
              "
            >
              Insights, guides, and wisdom for astrology,
              spirituality, and everyday living.
            </p>


            {/* =================================================
                MOBILE VIEW ALL BLOGS
            ================================================= */}

            <Link
              to="/blogs"
              className="
                group

                mt-3

                inline-flex

                h-[36px]

                items-center
                justify-center

                gap-2

                border
                border-[#B96819]/60

                bg-[#FFFDF8]

                px-4

                font-poppins
                text-[7.5px]
                font-semibold
                uppercase
                tracking-[0.18em]

                text-[#984B09]

                transition-all
                duration-300

                hover:border-[#AA5605]
                hover:bg-[#AA5605]
                hover:text-white
              "
            >

              <span>
                View All Blogs
              </span>

              <ArrowRight
                className="
                  h-3.5
                  w-3.5

                  transition-transform
                  duration-300

                  group-hover:translate-x-1
                "
                strokeWidth={1.7}
              />

            </Link>

          </div>

        </div>


        {/* ====================================================
            BLOG CAROUSEL
        ==================================================== */}

        <div
          className="
            blog-carousel-wrapper

            relative

            mt-6

            sm:mt-7

            md:mt-8

            lg:mt-8
          "
        >

          {/* ==================================================
              RIGHT EDGE FADE
          ================================================== */}

          {showRightFade && (
            <div
              aria-hidden="true"
              className="
                pointer-events-none

                absolute
                right-0
                top-0
                bottom-0

                z-20

                w-[12px]

                bg-gradient-to-r
                from-transparent
                via-[#FFF9F0]/[0.08]
                to-[#FFF9F0]/[0.24]

                sm:w-[14px]

                md:w-[16px]

                lg:hidden
              "
            />
          )}


          {/* ==================================================
              BLOG SCROLL
          ================================================== */}

          <div
            ref={scrollRef}
            className="
              blog-scroll

              flex

              snap-x
              snap-mandatory

              gap-4

              overflow-x-auto
              overflow-y-hidden

              overscroll-x-contain

              scroll-smooth

              pb-2

              [scrollbar-width:none]
              [-ms-overflow-style:none]

              sm:gap-5

              md:gap-5

              lg:grid
              lg:grid-cols-3
              lg:gap-6

              lg:overflow-visible
              lg:pb-0
              lg:snap-none

              xl:gap-7
            "
          >

            {blogPosts
              .slice(0, 3)
              .map((post, index) => (

                <div
                  key={post.id}
                  className="
                    min-w-[86%]

                    snap-start

                    sm:min-w-[78%]

                    md:min-w-[72%]

                    lg:min-w-0
                  "
                >

                  <BlogCard
                    post={post}
                    index={index}
                  />

                </div>

              ))}

          </div>

        </div>

      </div>


      {/* ======================================================
          RESPONSIVE SCROLLBAR
      ====================================================== */}

      <style>{`

        /* ====================================================
           COMPLETELY HIDE CAROUSEL SCROLLBAR
        ==================================================== */

        .blog-scroll::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        .blog-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }


        /* ====================================================
           MOBILE
        ==================================================== */

        @media (max-width: 639px) {

          .blog-scroll {
            padding-right: 0 !important;
            margin-right: 0 !important;

            scroll-padding-left: 0;
            scroll-padding-right: 0;
          }

        }


        /* ====================================================
           TABLET
        ==================================================== */

        @media (min-width: 640px) and (max-width: 1023px) {

          .blog-scroll {
            padding-right: 0 !important;
            margin-right: 0 !important;

            scroll-padding-left: 0;
            scroll-padding-right: 0;
          }

        }


        /* ====================================================
           DESKTOP
        ==================================================== */

        @media (min-width: 1024px) {

          .blog-scroll {
            display: grid !important;

            overflow-x: visible !important;

            scroll-snap-type: none;

            padding-right: 0 !important;
            margin-right: 0 !important;
          }

        }

      `}</style>

    </section>
  )
}