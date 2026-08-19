import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
} from 'lucide-react'

import { getAllProducts } from '../../services/products.service'
import { PRODUCT_CATEGORIES } from '../../data/products'
import ProductCard from './ProductCard'


/* =========================================================
   ANIMATION
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 18,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}


/* =========================================================
   STORE
========================================================= */

export default function Store() {
  const [products, setProducts] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)


  /* =======================================================
     FETCH PRODUCTS
  ======================================================= */

  useEffect(() => {
    let mounted = true

    getAllProducts()
      .then((data) => {
        if (!mounted) return

        setProducts(
          Array.isArray(data)
            ? data
            : []
        )

        setLoading(false)
      })
      .catch(() => {
        if (!mounted) return

        setProducts([])
        setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])


  /* =======================================================
     FILTER PRODUCTS
  ======================================================= */

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter(
          (product) =>
            product.category === activeCategory
        )


  /* =======================================================
     HOMEPAGE PRODUCT LIMIT
  ======================================================= */

  const visibleProducts =
    filteredProducts.slice(0, 4)


  return (
    <section
      id="store"
      aria-labelledby="store-heading"
      className="
        relative
        overflow-hidden
        border-y
        border-[#D8C3A3]/50
        bg-[#feedd1]
        pt-6
        pb-12
        sm:pt-7
        sm:pb-14
        lg:pt-9
        lg:pb-16
      "
    >

      {/* =====================================================
          BACKGROUND DECORATION
      ====================================================== */}

      {/* Large right circle */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-36
          top-12
          h-[440px]
          w-[440px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      {/* Inner right circle */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-20
          top-28
          h-[300px]
          w-[300px]
          rounded-full
          border
          border-[#C98A3D]/10
        "
      />

      {/* Bottom left circle */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-40
          -left-32
          h-[390px]
          w-[390px]
          rounded-full
          border
          border-[#C98A3D]/8
        "
      />

      {/* Soft center glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[48%]
          h-[460px]
          w-[460px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D9A45F]/[0.035]
          blur-3xl
        "
      />


      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1380px]
          px-4
          sm:px-6
          lg:px-8
        "
      >

        {/* ===================================================
            HEADER
        ==================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={fadeUp}
          className="
            mx-auto
            max-w-[760px]
            text-center
          "
        >

          {/* Eyebrow */}

          <div
            className="
              mb-2.5
              inline-flex
              items-center
              justify-center
              gap-2.5
              font-poppins
              text-[8px]
              font-semibold
              uppercase
              tracking-[0.28em]
              text-[#AA5605]
              sm:text-[9px]
            "
          >
          </div>


          {/* Main heading */}

          <h2
            id="store-heading"
            className="
              font-playfair
              text-[31px]
              font-medium
              leading-[1.05]
              tracking-[-0.035em]
              text-[#3F2318]
              sm:text-[38px]
              md:text-[42px]
              lg:text-[46px]
            "
          >
            Discover Your{' '}

            <span className="text-[#AA5605]">
              Sacred Essentials
            </span>
          </h2>


          {/* Ornament */}

          <div
            aria-hidden="true"
            className="
              mx-auto
              mt-3
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <span
              className="
                h-px
                w-8
                bg-[#C98A3D]/50
              "
            />

            <Sparkles
              className="
                h-3
                w-3
                text-[#C98A3D]
              "
              strokeWidth={1.4}
            />

            <span
              className="
                h-px
                w-8
                bg-[#C98A3D]/50
              "
            />
          </div>


          {/* Description */}

          <p
            className="
              mx-auto
              mt-3
              max-w-[650px]
              font-poppins
              text-[11px]
              leading-[1.65]
              text-[#70594A]
              sm:text-[12px]
              md:text-[13px]
            "
          >
            Authentic gemstones, rudraksha, bracelets and
            spiritual essentials selected to complement
            your personal journey.
          </p>

        </motion.div>


        {/* ===================================================
            FILTER + STORE ACTION
        ==================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          variants={fadeUp}
          className="
            relative
            mt-6
            sm:mt-7
            lg:mt-8
          "
        >

          {/* =================================================
              DESKTOP / TABLET CONTROL BAR

              GRID:
              LEFT SPACE | FILTER | STORE BUTTON
          ================================================== */}

          <div
            className="
              hidden
              md:grid
              md:grid-cols-[1fr_auto_1fr]
              md:items-center
              md:gap-5
            "
          >

            {/* Empty balancing column */}

            <div aria-hidden="true" />


            {/* =================================================
                CENTERED FILTER
            ================================================== */}

            <div
              role="tablist"
              aria-label="Product categories"
              className="
                flex
                w-fit
                max-w-full
                items-center
                justify-center
                gap-0.5
                overflow-x-auto
                border-y
                border-[#D8C3A3]
                bg-[#FBF7EF]/75
                px-1
                py-1
                shadow-[0_4px_18px_rgba(91,55,22,0.025)]
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >

              {PRODUCT_CATEGORIES.map((category) => {

                const active =
                  activeCategory === category

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() =>
                      setActiveCategory(category)
                    }
                    className={`
                      group
                      relative
                      shrink-0
                      cursor-pointer
                      whitespace-nowrap
                      px-3
                      py-2
                      font-poppins
                      text-[9px]
                      font-medium
                      transition-all
                      duration-300
                      focus:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#AA5605]/30
                      lg:px-4
                      lg:text-[10px]

                      ${
                        active
                          ? `
                              bg-[#E9DDCB]
                              text-[#AA5605]
                            `
                          : `
                              text-[#765B48]
                              hover:bg-[#EEE5D8]
                              hover:text-[#AA5605]
                            `
                      }
                    `}
                  >
                    {category}

                    {/* Active indicator */}

                    <span
                      className={`
                        absolute
                        bottom-0
                        left-1/2
                        h-[1px]
                        -translate-x-1/2
                        bg-[#AA5605]
                        transition-all
                        duration-300

                        ${
                          active
                            ? 'w-5 opacity-100'
                            : 'w-0 opacity-0 group-hover:w-4 group-hover:opacity-70'
                        }
                      `}
                    />

                  </button>
                )
              })}

            </div>


            {/* =================================================
                VISIT FULL STORE
            ================================================== */}

            <div className="flex justify-end">

              <button
                type="button"
                className="
                  group
                  inline-flex
                  h-9
                  w-auto
                  max-w-fit
                  cursor-pointer
                  items-center
                  justify-center
                  gap-2
                  border
                  border-[#AA5605]
                  bg-[#AA5605]
                  px-4
                  font-poppins
                  text-[8px]
                  font-semibold
                  text-white
                  shadow-[0_5px_16px_rgba(170,86,5,0.10)]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#8D4503]
                  hover:shadow-[0_8px_20px_rgba(170,86,5,0.16)]
                  active:translate-y-0
                  lg:h-10
                  lg:px-5
                  lg:text-[9px]
                "
              >
                <span>
                  Visit Full Store
                </span>

                <ArrowRight
                  className="
                    h-3
                    w-3
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                    sm:h-3.5
                    sm:w-3.5
                  "
                  strokeWidth={1.8}
                />
              </button>

            </div>

          </div>


          {/* =================================================
              MOBILE CONTROL BAR

              Filter first → compact CTA underneath.
          ================================================== */}

          <div
            className="
              flex
              flex-col
              items-center
              gap-3
              md:hidden
            "
          >

            {/* Mobile filter */}

            <div
              role="tablist"
              aria-label="Product categories"
              className="
                flex
                w-fit
                max-w-full
                items-center
                justify-center
                gap-0.5
                overflow-x-auto
                border-y
                border-[#D8C3A3]
                bg-[#FBF7EF]/75
                px-1
                py-1
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >

              {PRODUCT_CATEGORIES.map((category) => {

                const active =
                  activeCategory === category

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() =>
                      setActiveCategory(category)
                    }
                    className={`
                      group
                      relative
                      shrink-0
                      cursor-pointer
                      whitespace-nowrap
                      px-2.5
                      py-2
                      font-poppins
                      text-[8px]
                      font-medium
                      transition-all
                      duration-300
                      focus:outline-none

                      ${
                        active
                          ? `
                              bg-[#E9DDCB]
                              text-[#AA5605]
                            `
                          : `
                              text-[#765B48]
                              hover:bg-[#EEE5D8]
                              hover:text-[#AA5605]
                            `
                      }
                    `}
                  >
                    {category}

                    <span
                      className={`
                        absolute
                        bottom-0
                        left-1/2
                        h-[1px]
                        -translate-x-1/2
                        bg-[#AA5605]
                        transition-all
                        duration-300

                        ${
                          active
                            ? 'w-4 opacity-100'
                            : 'w-0 opacity-0'
                        }
                      `}
                    />

                  </button>
                )
              })}

            </div>


            {/* Mobile CTA */}

            <button
              type="button"
              className="
                group
                inline-flex
                h-9
                w-auto
                max-w-fit
                cursor-pointer
                items-center
                justify-center
                gap-2
                border
                border-[#AA5605]
                bg-[#AA5605]
                px-5
                font-poppins
                text-[8px]
                font-semibold
                text-white
                shadow-[0_5px_15px_rgba(170,86,5,0.10)]
                transition-all
                duration-300
                hover:bg-[#8D4503]
                active:scale-[0.98]
              "
            >
              <span>
                Visit Full Store
              </span>

              <ArrowRight
                className="
                  h-3
                  w-3
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                "
                strokeWidth={1.8}
              />
            </button>

          </div>

        </motion.div>


        {/* ===================================================
            PRODUCTS
        ==================================================== */}

        <div
          className="
            mt-7
            sm:mt-8
            lg:mt-9
          "
        >

          {/* =================================================
              LOADING
          ================================================== */}

          {loading ? (

            <div
              className="
                grid
                grid-cols-2
                gap-3
                sm:gap-5
                lg:grid-cols-4
                lg:gap-5
                xl:gap-6
              "
            >

              {Array.from({ length: 4 }).map(
                (_, index) => (

                  <div
                    key={index}
                    className="
                      aspect-[0.76]
                      animate-pulse
                      border
                      border-[#D8C3A3]
                      bg-[#EAE1D4]
                      sm:aspect-[0.78]
                      lg:aspect-auto
                      lg:h-[390px]
                    "
                  />

                )
              )}

            </div>

          ) : visibleProducts.length > 0 ? (

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.08,
              }}
              variants={fadeUp}
              className="
                grid
                grid-cols-2
                gap-3
                sm:gap-5
                lg:grid-cols-4
                lg:gap-5
                xl:gap-6
              "
            >

              {visibleProducts.map(
                (product, index) => (

                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />

                )
              )}

            </motion.div>

          ) : (

            <div
              className="
                flex
                min-h-[160px]
                items-center
                justify-center
                border
                border-[#D8C3A3]
                bg-[#FBF7EF]
                px-6
                text-center
              "
            >
              <p
                className="
                  font-poppins
                  text-sm
                  text-[#765B48]
                "
              >
                No products available in this category.
              </p>
            </div>

          )}

        </div>

      </div>
    </section>
  )
}