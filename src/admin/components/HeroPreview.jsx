export default function HeroPreview({
  slide,
}) {
  if (!slide) {
    return (
      <div className="flex min-h-[360px] items-center justify-center border border-[#8D4503]/10 bg-[#542505]">
        <p className="font-poppins text-sm text-white/50">
          No hero slide available
        </p>
      </div>
    );
  }

  const background =
    slide.background?.type === "image"
      ? `url(${slide.background.value})`
      : slide.background?.value ||
        "#542505";

  return (
    <div className="relative min-h-[360px] overflow-hidden bg-[#542505]">

      {/* Background */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            slide.background?.type ===
            "image"
              ? background
              : undefined,

          backgroundColor:
            slide.background?.type !==
            "image"
              ? background
              : undefined,
        }}
      />

      {/* Overlay */}

      {slide.background?.overlay && (
        <div
          className="absolute inset-0"
          style={{
            background:
              slide.background.overlay,
          }}
        />
      )}

      {/* Zodiac */}

      {slide.zodiacWheel?.enabled &&
        slide.zodiacWheel?.image && (
          <img
            src={
              slide.zodiacWheel.image
            }
            alt=""
            className="absolute right-[-8%] top-1/2 w-[52%] -translate-y-1/2 object-contain"
            style={{
              opacity:
                slide.zodiacWheel
                  .opacity ?? 1,
            }}
          />
        )}

      {/* Content */}

      <div className="relative z-10 flex min-h-[360px] items-center p-8 sm:p-10">

        <div className="max-w-[52%]">

          {slide.eyebrow && (
            <p className="mb-3 font-poppins text-[8px] font-semibold uppercase tracking-[0.18em] text-[#C98A3D]">
              {slide.eyebrow}
            </p>
          )}

          <h3 className="font-playfair text-3xl font-medium leading-[1.05] text-white sm:text-4xl">
            {slide.title}
            {slide.accent && (
              <span>
                {slide.accent}
              </span>
            )}
          </h3>

          {slide.description && (
            <p className="mt-4 max-w-md font-poppins text-xs leading-5 text-white/70">
              {slide.description}
            </p>
          )}

          <div className="mt-5 flex gap-2">

            {slide.primaryLabel && (
              <span className="bg-[#C98A3D] px-4 py-2 font-poppins text-[8px] font-semibold uppercase tracking-wider text-white">
                {slide.primaryLabel}
              </span>
            )}

            {slide.secondaryLabel && (
              <span className="border border-white/30 px-4 py-2 font-poppins text-[8px] font-semibold uppercase tracking-wider text-white">
                {slide.secondaryLabel}
              </span>
            )}

          </div>

        </div>


        {/* Hero image */}

        {slide.image && (
          <img
            src={slide.image}
            alt=""
            className="absolute bottom-0 right-[5%] z-10 max-h-[85%] max-w-[40%] object-contain"
          />
        )}

      </div>

    </div>
  );
}