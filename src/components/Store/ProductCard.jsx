import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Clock3,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'


/* =========================================================
   FALLBACK IMAGE
========================================================= */

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85'


/* =========================================================
   CARD ANIMATION
========================================================= */

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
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


/* =========================================================
   PRICE FORMATTER
========================================================= */

function formatPrice(price) {
  if (
    price === undefined ||
    price === null ||
    price === ''
  ) {
    return null
  }

  const numericPrice = Number(price)

  if (Number.isNaN(numericPrice)) {
    return price
  }

  return numericPrice.toLocaleString('en-IN')
}


/* =========================================================
   PRODUCT CARD
========================================================= */

export default function ProductCard({
  product,
  index = 0,
}) {
  if (!product) return null

  const {
    title = 'Untitled Product',
    category = 'Collection',
    image = FALLBACK_IMAGE,
    slug,
    badge,
    duration,
    students,
  } = product

  const productSlug =
    slug ||
    product.id ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const price = formatPrice(product.price)


  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        delay: index * 0.07,
      }}
      className="
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
        border
        border-[#E4CFB1]
        bg-[#FBF7EF]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[#C98A3D]
        hover:shadow-[0_14px_32px_rgba(91,55,22,0.08)]
      "
    >

      {/* =====================================================
          IMAGE
      ====================================================== */}

      <div className="relative p-2.5 sm:p-3">

        <div
          className="
            relative
            aspect-[16/10]
            overflow-hidden
            border
            border-[#E2C9A8]
            bg-[#F0E3D0]
          "
        >

          {/* Product image */}

          <img
            src={image || FALLBACK_IMAGE}
            alt={title}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.035]
            "
            onError={(event) => {
              event.currentTarget.src = FALLBACK_IMAGE
            }}
          />


          {/* Subtle image overlay */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/20
              via-transparent
              to-transparent
              opacity-60
            "
          />


          {/* =================================================
              CATEGORY
          ================================================== */}

          <div
            className="
              absolute
              left-3
              top-3
              border
              border-white/50
              bg-[#FBF7EF]/90
              px-2.5
              py-1.5
              backdrop-blur-sm
            "
          >
            <span
              className="
                font-poppins
                text-[7px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#7A3D09]
                sm:text-[8px]
              "
            >
              {category}
            </span>
          </div>


          {/* =================================================
              BADGE
          ================================================== */}

          {badge && (
            <div
              className="
                absolute
                right-3
                top-3
                border
                border-[#D9A76A]
                bg-[#FFF9EF]/95
                px-2.5
                py-1.5
                backdrop-blur-sm
              "
            >
              <span
                className="
                  font-poppins
                  text-[7px]
                  font-semibold
                  uppercase
                  tracking-[0.12em]
                  text-[#A65308]
                  sm:text-[8px]
                "
              >
                {badge}
              </span>
            </div>
          )}


          {/* =================================================
              DECORATIVE CORNERS
          ================================================== */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              bottom-3
              left-3
              h-5
              w-5
              border-b
              border-l
              border-white/60
            "
          />

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              right-3
              top-3
              h-5
              w-5
              border-r
              border-t
              border-white/60
            "
          />

        </div>
      </div>


      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          flex
          flex-1
          flex-col
          px-4
          pb-4
          pt-0.5
          sm:px-5
          sm:pb-5
        "
      >

        {/* Small editorial divider */}

        <div className="mb-3 flex items-center gap-2">

          <span
            className="
              h-px
              w-9
              bg-[#B85C08]
            "
          />

          <span
            className="
              h-px
              flex-1
              bg-[#E5D3BA]
            "
          />

        </div>


        {/* =================================================
            TITLE
        ================================================== */}

        <h3
          className="
            min-h-[2.9rem]
            font-playfair
            text-[1.05rem]
            font-semibold
            leading-[1.2]
            tracking-[-0.015em]
            text-[#3D2114]
            transition-colors
            duration-300
            group-hover:text-[#9D4D08]
            sm:text-[1.25rem]
          "
        >
          {title}
        </h3>


        {/* =================================================
            DESCRIPTION
        ================================================== */}

        {product.description && (
          <p
            className="
              mt-1.5
              line-clamp-2
              min-h-[2.35rem]
              font-poppins
              text-[10px]
              leading-[1.45]
              text-[#795F4D]
              sm:text-[12px]
            "
          >
            {product.description}
          </p>
        )}


        {/* =================================================
            META INFORMATION
        ================================================== */}

        {(students || duration) && (
          <div
            className="
              mt-3
              flex
              min-h-[32px]
              items-center
              border-y
              border-[#E6D2B8]
              py-2
            "
          >

            {students && (
              <div
                className="
                  flex
                  min-w-0
                  flex-1
                  items-center
                  gap-1.5
                "
              >
                <Sparkles
                  className="
                    h-3.5
                    w-3.5
                    shrink-0
                    text-[#B85C08]
                  "
                  strokeWidth={1.6}
                />

                <span
                  className="
                    truncate
                    font-poppins
                    text-[9px]
                    text-[#755D4B]
                    sm:text-[10px]
                  "
                >
                  {students}
                </span>
              </div>
            )}


            {students && duration && (
              <span
                className="
                  mx-2
                  h-4
                  w-px
                  shrink-0
                  bg-[#D9C0A0]
                "
              />
            )}


            {duration && (
              <div
                className="
                  flex
                  shrink-0
                  items-center
                  gap-1.5
                "
              >
                <Clock3
                  className="
                    h-3.5
                    w-3.5
                    text-[#B85C08]
                  "
                  strokeWidth={1.6}
                />

                <span
                  className="
                    font-poppins
                    text-[9px]
                    text-[#755D4B]
                    sm:text-[10px]
                  "
                >
                  {duration}
                </span>
              </div>
            )}

          </div>
        )}


        {/* =================================================
            FOOTER
        ================================================== */}

      <div
  className="
    mt-auto
    flex
    items-end
    justify-between
    gap-1.5
    pt-4
    sm:gap-3
  "
>

          {/* =================================================
              PRICE
          ================================================== */}

          {price ? (
            <div
              className="
                flex
                items-baseline
                gap-0.5
                whitespace-nowrap
              "
            >
              <span
                className="
                  font-playfair
                  text-[14px]
                  font-medium
                  leading-none
                  text-[#6F3C20]
                  sm:text-[15px]
                "
              >
                ₹
              </span>

              <span
                className="
                  font-playfair
                  text-[19px]
                  font-semibold
                  leading-none
                  tracking-[-0.02em]
                  text-[#3D2114]
                  sm:text-[21px]
                "
              >
                {price}
              </span>
            </div>
          ) : (
            <span />
          )}


          {/* =================================================
              SHOP NOW — BUTTON STYLE
          ================================================== */}



<Link
  to={`/store/${productSlug}`}
  className="
    group/cta
    relative
    inline-flex
    h-[26px]
    shrink-0
    cursor-pointer
    items-center
    justify-center
    gap-1
    overflow-hidden
    rounded-[2px]
    border
    border-[#AA5605]
    bg-transparent
    px-[7px]
    font-poppins
    text-[6.5px]
    font-semibold
    uppercase
    tracking-[0.10em]
    text-[#A65308]
    shadow-[0_2px_6px_rgba(170,86,5,0.04)]
    transition-all
    duration-300
    hover:-translate-y-[1px]
    hover:text-[#FFF9EF]
    hover:shadow-[0_5px_12px_rgba(170,86,5,0.12)]
    active:translate-y-0

    sm:h-[30px]
    sm:gap-1.5
    sm:px-2.5
    sm:text-[7.5px]
    sm:tracking-[0.13em]

    lg:h-[34px]
    lg:px-3.5
    lg:text-[8px]
    lg:tracking-[0.15em]
  "
>
  {/* Animated hover fill */}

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
      group-hover/cta:translate-y-0
    "
  />

  <span className="relative z-10 whitespace-nowrap">
    Shop Now
  </span>

</Link>

        </div>

      </div>

    </motion.article>
  )
}