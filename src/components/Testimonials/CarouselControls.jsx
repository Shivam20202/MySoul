export default function CarouselControls({
  paginationDots = [],
  activeIndex = 0,
  onDotClick,
}) {
  if (!paginationDots.length) return null

  return (
    <div
      className="
        mt-7
        flex
        items-center
        justify-center
      "
      role="tablist"
      aria-label="Student testimonial pagination"
    >
      <div
        className="
          flex
          items-center
          gap-2
          rounded-full
          border
          border-[#C98A3D]/15
          bg-[#FFF9F0]/60
          px-3
          py-2
          shadow-[0_8px_25px_rgba(75,42,20,0.06)]
          backdrop-blur-sm
        "
      >
        {paginationDots.map((testimonial, index) => {
          const isActive = index === activeIndex

          return (
            <button
              key={testimonial.id ?? index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to testimonial ${index + 1}`}
              onClick={() => onDotClick(index)}
              className="
                group
                relative
                flex
                h-3
                items-center
                justify-center
                rounded-full
                transition-all
                duration-300
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-3
                focus-visible:outline-[#B96819]
              "
            >
              <span
                className={`
                  block
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? 'h-2 w-8 bg-gradient-to-r from-[#8D4503] via-[#C96D18] to-[#D97720] shadow-[0_2px_8px_rgba(185,104,25,0.35)]'
                      : 'h-2 w-2 bg-[#B96819]/25 group-hover:w-3 group-hover:bg-[#B96819]/50'
                  }
                `}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}