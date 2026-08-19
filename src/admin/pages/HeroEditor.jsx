import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  createHeroSlide,
  getHeroSlide,
  updateHeroSlide,
} from "../services/heroApi";

import ImageUpload from "../components/ImageUpload";


/* =========================================================
   DEFAULT SLIDE
========================================================= */

const emptySlide = {
  title: "",
  accent: "",

  eyebrow:
    "VEDIC ASTROLOGY & SPIRITUAL GUIDANCE",

  description: "",

  primaryLabel:
    "BOOK A CONSULTATION",

  secondaryLabel:
    "EXPLORE YOUR REPORTS",

  image: "",
  imageAlt: "",
  imageClass: "",

  background: {
    type: "color",
    value: "#542505",
    overlay: "",
  },

  zodiacWheel: {
    enabled: true,
    image: "",
    opacity: 0.75,
  },

  cards: [],

  order: 0,
  active: true,
  duration: 7000,
};


/* =========================================================
   HERO EDITOR
========================================================= */

export default function HeroEditor() {
  const { id } = useParams();

  const navigate = useNavigate();

  const isNew =
    !id || id === "new";


  const [form, setForm] =
    useState(emptySlide);

  const [loading, setLoading] =
    useState(!isNew);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");


  /* =======================================================
     LOAD HERO
  ======================================================= */

  useEffect(() => {
    if (isNew) return;

    const loadSlide = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getHeroSlide(id);

        const slide =
          response?.slide ||
          response?.data ||
          response;

        setForm({
          ...emptySlide,

          ...slide,

          background: {
            ...emptySlide.background,
            ...(slide.background || {}),
          },

          zodiacWheel: {
            ...emptySlide.zodiacWheel,
            ...(slide.zodiacWheel || {}),
          },

          cards: Array.isArray(slide.cards)
            ? slide.cards
            : [],
        });

      } catch (error) {
        setError(
          error.message ||
          "Failed to load hero banner"
        );

      } finally {
        setLoading(false);
      }
    };

    loadSlide();
  }, [id, isNew]);


  /* =======================================================
     FIELD HELPERS
  ======================================================= */

  const updateField = (
    field,
    value
  ) => {
    setForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };


  /* =======================================================
     BACKGROUND
  ======================================================= */

  const updateBackground = (
    field,
    value
  ) => {
    setForm(
      (current) => ({
        ...current,

        background: {
          ...current.background,
          [field]: value,
        },
      })
    );
  };


  /* =======================================================
     ZODIAC
  ======================================================= */

  const updateZodiac = (
    field,
    value
  ) => {
    setForm(
      (current) => ({
        ...current,

        zodiacWheel: {
          ...current.zodiacWheel,
          [field]: value,
        },
      })
    );
  };


  /* =======================================================
     FLOATING CARDS
  ======================================================= */

  const updateCard = (
    index,
    field,
    value
  ) => {
    setForm(
      (current) => {
        const cards = [
          ...(current.cards || []),
        ];

        cards[index] = {
          ...cards[index],
          [field]: value,
        };

        return {
          ...current,
          cards,
        };
      }
    );
  };


  const addCard = () => {
    setForm(
      (current) => {
        const cards =
          current.cards || [];

        if (cards.length >= 3) {
          return current;
        }

        return {
          ...current,

          cards: [
            ...cards,
            {
              value: "",
              label: "",
            },
          ],
        };
      }
    );
  };


  const removeCard = (
    index
  ) => {
    setForm(
      (current) => ({
        ...current,

        cards: (
          current.cards || []
        ).filter(
          (_, cardIndex) =>
            cardIndex !== index
        ),
      })
    );
  };


  /* =======================================================
     SAVE
  ======================================================= */

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (isNew) {
        await createHeroSlide(
          form
        );
      } else {
        await updateHeroSlide(
          id,
          form
        );
      }

      navigate("/admin/hero");

    } catch (error) {
      setError(
        error.message ||
        "Failed to save hero banner"
      );

    } finally {
      setSaving(false);
    }
  };


  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">

        <div
          className="
            h-8
            w-8
            animate-spin
            rounded-full
            border-2
            border-[#C98A3D]/30
            border-t-[#AA5605]
          "
        />

      </div>
    );
  }


  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="mx-auto max-w-[1400px]">

      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

        <div>

          <Link
            to="/admin/hero"
            className="
              font-poppins
              text-[9px]
              font-semibold
              uppercase
              tracking-wider
              text-[#AA5605]
            "
          >
            ← Hero Banners
          </Link>


          <h2
            className="
              mt-3
              font-playfair
              text-3xl
              text-[#542505]
              sm:text-4xl
            "
          >
            {isNew
              ? "Create Hero Banner"
              : "Edit Hero Banner"}
          </h2>

        </div>

      </div>


      {/* ===================================================
          ERROR
      =================================================== */}

      {error && (
        <div
          className="
            mb-6
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            font-poppins
            text-xs
            text-red-700
          "
        >
          {error}
        </div>
      )}


      <form
        onSubmit={handleSubmit}
        className="
          grid
          gap-6
          xl:grid-cols-[1fr_420px]
        "
      >

        {/* =================================================
            MAIN FORM
        ================================================= */}

        <div className="space-y-6">


          {/* =================================================
              CONTENT
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Content
            </p>


            <div className="mt-5 space-y-5">

              {/* EYEBROW */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Eyebrow
                </label>

                <input
                  value={
                    form.eyebrow
                  }
                  onChange={(e) =>
                    updateField(
                      "eyebrow",
                      e.target.value
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>


              {/* TITLE */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Title
                </label>

                <input
                  required
                  value={
                    form.title
                  }
                  onChange={(e) =>
                    updateField(
                      "title",
                      e.target.value
                    )
                  }
                  className="
                    h-12
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>


              {/* ACCENT */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Accent
                </label>

                <input
                  value={
                    form.accent
                  }
                  onChange={(e) =>
                    updateField(
                      "accent",
                      e.target.value
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>


              {/* DESCRIPTION */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Description
                </label>

                <textarea
                  rows={4}
                  value={
                    form.description
                  }
                  onChange={(e) =>
                    updateField(
                      "description",
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    resize-none
                    border
                    border-[#8D4503]/15
                    p-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>

            </div>

          </section>


          {/* =================================================
              BUTTONS
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Buttons
            </p>


            <div className="mt-5 grid gap-5 sm:grid-cols-2">

              {/* PRIMARY */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Primary button
                </label>

                <input
                  value={
                    form.primaryLabel
                  }
                  onChange={(e) =>
                    updateField(
                      "primaryLabel",
                      e.target.value
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>


              {/* SECONDARY */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Secondary button
                </label>

                <input
                  value={
                    form.secondaryLabel
                  }
                  onChange={(e) =>
                    updateField(
                      "secondaryLabel",
                      e.target.value
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>

            </div>

          </section>


          {/* =================================================
              VISUALS
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Visuals
            </p>


            <div className="mt-5 space-y-6">


              {/* HERO IMAGE UPLOAD */}

              <ImageUpload
                type="hero"
                value={
                  form.image
                }
                onChange={(url) =>
                  updateField(
                    "image",
                    url
                  )
                }
                label="Hero Image"
              />


              {/* ALT TEXT */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Image alt text
                </label>

                <input
                  value={
                    form.imageAlt
                  }
                  onChange={(e) =>
                    updateField(
                      "imageAlt",
                      e.target.value
                    )
                  }
                  placeholder="Describe the hero image"
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>

            </div>

          </section>


          {/* =================================================
              BACKGROUND
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Background
            </p>


            <div className="mt-5 space-y-5">


              {/* TYPE */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Background type
                </label>

                <select
                  value={
                    form.background.type
                  }
                  onChange={(e) =>
                    updateBackground(
                      "type",
                      e.target.value
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    bg-white
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                >

                  <option value="color">
                    Color
                  </option>

                  <option value="image">
                    Image
                  </option>

                  <option value="gradient">
                    Gradient
                  </option>

                </select>

              </div>


              {/* BACKGROUND VALUE */}

              {form.background.type ===
              "image" ? (

                <ImageUpload
                  type="hero-background"
                  value={
                    form.background.value
                  }
                  onChange={(url) =>
                    updateBackground(
                      "value",
                      url
                    )
                  }
                  label="Background Image"
                />

              ) : (

                <div>

                  <label
                    className="
                      mb-2
                      block
                      font-poppins
                      text-xs
                      font-semibold
                      text-[#542505]
                    "
                  >
                    Background value
                  </label>

                  <input
                    value={
                      form.background.value
                    }
                    onChange={(e) =>
                      updateBackground(
                        "value",
                        e.target.value
                      )
                    }
                    placeholder={
                      form.background.type ===
                      "gradient"
                        ? "linear-gradient(135deg, #542505, #AA5605)"
                        : "#542505"
                    }
                    className="
                      h-11
                      w-full
                      border
                      border-[#8D4503]/15
                      px-3
                      font-poppins
                      text-sm
                      outline-none
                      focus:border-[#AA5605]
                    "
                  />

                </div>

              )}


              {/* OVERLAY */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Overlay
                </label>

                <input
                  value={
                    form.background.overlay
                  }
                  onChange={(e) =>
                    updateBackground(
                      "overlay",
                      e.target.value
                    )
                  }
                  placeholder="rgba(0,0,0,0.2)"
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>

            </div>

          </section>


          {/* =================================================
              ZODIAC WHEEL
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Zodiac Wheel
            </p>


            <div className="mt-5 space-y-6">


              {/* ENABLE */}

              <label
                className="
                  flex
                  cursor-pointer
                  items-center
                  gap-3
                "
              >

                <input
                  type="checkbox"
                  checked={
                    form.zodiacWheel.enabled
                  }
                  onChange={(e) =>
                    updateZodiac(
                      "enabled",
                      e.target.checked
                    )
                  }
                  className="
                    h-4
                    w-4
                    accent-[#AA5605]
                  "
                />

                <span
                  className="
                    font-poppins
                    text-sm
                    text-[#542505]
                  "
                >
                  Show zodiac wheel
                </span>

              </label>


              {/* ZODIAC IMAGE */}

              <ImageUpload
                type="zodiac"
                value={
                  form.zodiacWheel.image
                }
                onChange={(url) =>
                  updateZodiac(
                    "image",
                    url
                  )
                }
                label="Zodiac Wheel Image"
              />


              {/* OPACITY */}

              <div>

                <div
                  className="
                    mb-2
                    flex
                    justify-between
                  "
                >

                  <label
                    className="
                      font-poppins
                      text-xs
                      font-semibold
                      text-[#542505]
                    "
                  >
                    Opacity
                  </label>

                  <span
                    className="
                      font-poppins
                      text-xs
                      text-[#AA5605]
                    "
                  >
                    {Math.round(
                      (
                        form.zodiacWheel.opacity ||
                        0
                      ) * 100
                    )}
                    %
                  </span>

                </div>


                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={
                    form.zodiacWheel.opacity
                  }
                  onChange={(e) =>
                    updateZodiac(
                      "opacity",
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="
                    w-full
                    accent-[#AA5605]
                  "
                />

              </div>

            </div>

          </section>


          {/* =================================================
              FLOATING CARDS
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <div
              className="
                flex
                flex-col
                justify-between
                gap-3
                sm:flex-row
                sm:items-start
              "
            >

              <div>

                <p
                  className="
                    font-poppins
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[#AA5605]
                  "
                >
                  Floating Cards
                </p>

                <h3
                  className="
                    mt-2
                    font-playfair
                    text-2xl
                    text-[#542505]
                  "
                >
                  Hero trust indicators
                </h3>

                <p
                  className="
                    mt-1
                    max-w-xl
                    font-poppins
                    text-xs
                    leading-5
                    text-[#542505]/50
                  "
                >
                  Add up to three small
                  information cards displayed
                  around the hero visual.
                </p>

              </div>


              <button
                type="button"
                onClick={addCard}
                disabled={
                  (form.cards || []).length >= 3
                }
                className="
                  inline-flex
                  h-10
                  shrink-0
                  items-center
                  justify-center
                  bg-[#AA5605]
                  px-4
                  font-poppins
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.12em]
                  text-white
                  transition
                  hover:bg-[#8D4503]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                + Add Card
              </button>

            </div>


            <div className="mt-6 space-y-4">

              {(form.cards || []).length === 0 ? (

                <div
                  className="
                    border
                    border-dashed
                    border-[#8D4503]/20
                    bg-[#F9F3E9]/40
                    px-5
                    py-8
                    text-center
                  "
                >

                  <p
                    className="
                      font-poppins
                      text-xs
                      font-medium
                      text-[#542505]/60
                    "
                  >
                    No floating cards added
                  </p>

                  <p
                    className="
                      mt-1
                      font-poppins
                      text-[10px]
                      text-[#542505]/40
                    "
                  >
                    Add cards such as
                    "53+ Years of Legacy"
                    or "98% Positive Feedback".
                  </p>

                </div>

              ) : (

                (form.cards || []).map(
                  (card, index) => (

                    <div
                      key={index}
                      className="
                        border
                        border-[#8D4503]/10
                        bg-[#F9F3E9]/45
                        p-4
                      "
                    >

                      <div
                        className="
                          mb-4
                          flex
                          items-center
                          justify-between
                        "
                      >

                        <div
                          className="
                            flex
                            items-center
                            gap-3
                          "
                        >

                          <span
                            className="
                              flex
                              h-7
                              w-7
                              items-center
                              justify-center
                              bg-[#AA5605]
                              font-poppins
                              text-[10px]
                              font-semibold
                              text-white
                            "
                          >
                            {index + 1}
                          </span>


                          <div>

                            <p
                              className="
                                font-poppins
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.12em]
                                text-[#542505]
                              "
                            >
                              Card {index + 1}
                            </p>

                            <p
                              className="
                                mt-0.5
                                font-poppins
                                text-[9px]
                                text-[#542505]/40
                              "
                            >
                              Displayed around hero image
                            </p>

                          </div>

                        </div>


                        <button
                          type="button"
                          onClick={() =>
                            removeCard(index)
                          }
                          className="
                            font-poppins
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-wider
                            text-red-600
                            transition
                            hover:text-red-800
                          "
                        >
                          Remove
                        </button>

                      </div>


                      <div
                        className="
                          grid
                          gap-4
                          sm:grid-cols-2
                        "
                      >

                        {/* VALUE */}

                        <div>

                          <label
                            className="
                              mb-2
                              block
                              font-poppins
                              text-[10px]
                              font-semibold
                              text-[#542505]
                            "
                          >
                            Value
                          </label>

                          <input
                            value={
                              card.value || ""
                            }
                            onChange={(e) =>
                              updateCard(
                                index,
                                "value",
                                e.target.value
                              )
                            }
                            placeholder="53+"
                            className="
                              h-11
                              w-full
                              border
                              border-[#8D4503]/15
                              bg-white
                              px-3
                              font-poppins
                              text-sm
                              font-semibold
                              outline-none
                              focus:border-[#AA5605]
                            "
                          />

                        </div>


                        {/* LABEL */}

                        <div>

                          <label
                            className="
                              mb-2
                              block
                              font-poppins
                              text-[10px]
                              font-semibold
                              text-[#542505]
                            "
                          >
                            Label
                          </label>

                          <input
                            value={
                              card.label || ""
                            }
                            onChange={(e) =>
                              updateCard(
                                index,
                                "label",
                                e.target.value
                              )
                            }
                            placeholder="Years of Legacy"
                            className="
                              h-11
                              w-full
                              border
                              border-[#8D4503]/15
                              bg-white
                              px-3
                              font-poppins
                              text-sm
                              outline-none
                              focus:border-[#AA5605]
                            "
                          />

                        </div>

                      </div>


                      {/* CARD PREVIEW */}

                      <div
                        className="
                          mt-4
                          flex
                          items-center
                          justify-between
                          border-t
                          border-[#8D4503]/10
                          pt-4
                        "
                      >

                        <span
                          className="
                            font-poppins
                            text-[9px]
                            uppercase
                            tracking-wider
                            text-[#542505]/40
                          "
                        >
                          Preview
                        </span>


                        <div
                          className="
                            inline-flex
                            items-center
                            gap-2
                            border
                            border-[#C98A3D]/30
                            bg-white
                            px-3
                            py-2
                            shadow-sm
                          "
                        >

                          <span
                            className="
                              font-poppins
                              text-[10px]
                              font-semibold
                              text-[#542505]
                            "
                          >
                            {card.value ||
                              "Value"}
                          </span>

                          <span
                            className="
                              font-poppins
                              text-[9px]
                              text-[#542505]/70
                            "
                          >
                            {card.label ||
                              "Label"}
                          </span>

                        </div>

                      </div>

                    </div>

                  )
                )

              )}

            </div>


            {(form.cards || []).length >= 3 && (
              <p
                className="
                  mt-4
                  font-poppins
                  text-[9px]
                  text-[#542505]/45
                "
              >
                Maximum of 3 floating cards reached.
              </p>
            )}

          </section>


          {/* =================================================
              SLIDE SETTINGS
          ================================================= */}

          <section
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-6
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Slide Settings
            </p>


            <div
              className="
                mt-5
                grid
                gap-5
                sm:grid-cols-2
              "
            >

              {/* ORDER */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Order
                </label>

                <input
                  type="number"
                  value={
                    form.order
                  }
                  onChange={(e) =>
                    updateField(
                      "order",
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>


              {/* DURATION */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Duration (ms)
                </label>

                <input
                  type="number"
                  min="1000"
                  value={
                    form.duration
                  }
                  onChange={(e) =>
                    updateField(
                      "duration",
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="
                    h-11
                    w-full
                    border
                    border-[#8D4503]/15
                    px-3
                    font-poppins
                    text-sm
                    outline-none
                    focus:border-[#AA5605]
                  "
                />

              </div>

            </div>


            {/* ACTIVE */}

            <label
              className="
                mt-5
                flex
                cursor-pointer
                items-center
                gap-3
              "
            >

              <input
                type="checkbox"
                checked={
                  form.active
                }
                onChange={(e) =>
                  updateField(
                    "active",
                    e.target.checked
                  )
                }
                className="
                  h-4
                  w-4
                  accent-[#AA5605]
                "
              />

              <span
                className="
                  font-poppins
                  text-sm
                  text-[#542505]
                "
              >
                Active banner
              </span>

            </label>

          </section>

        </div>


        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <aside
          className="
            xl:sticky
            xl:top-[96px]
            xl:h-fit
          "
        >

          <div
            className="
              border
              border-[#8D4503]/10
              bg-white
              p-5
            "
          >

            <p
              className="
                font-poppins
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#AA5605]
              "
            >
              Preview
            </p>


            <div className="mt-4">

              <div
                className="
                  relative
                  aspect-[4/3]
                  overflow-hidden
                  bg-[#542505]
                "
              >

                {/* BACKGROUND IMAGE */}

                {form.background.type ===
                  "image" &&
                  form.background.value && (

                  <img
                    src={
                      form.background.value
                    }
                    alt=""
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                    "
                  />

                )}


                {/* BACKGROUND COLOR */}

                {form.background.type ===
                  "color" && (

                  <div
                    className="
                      absolute
                      inset-0
                    "
                    style={{
                      backgroundColor:
                        form.background.value,
                    }}
                  />

                )}


                {/* BACKGROUND GRADIENT */}

                {form.background.type ===
                  "gradient" && (

                  <div
                    className="
                      absolute
                      inset-0
                    "
                    style={{
                      background:
                        form.background.value,
                    }}
                  />

                )}


                {/* OVERLAY */}

                {form.background.overlay && (

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                    "
                    style={{
                      background:
                        form.background.overlay,
                    }}
                  />

                )}


                {/* ZODIAC */}

                {form.zodiacWheel.enabled &&
                  form.zodiacWheel.image && (

                  <img
                    src={
                      form.zodiacWheel.image
                    }
                    alt=""
                    className="
                      absolute
                      right-[-20%]
                      top-1/2
                      z-[2]
                      w-[75%]
                      -translate-y-1/2
                      object-contain
                    "
                    style={{
                      opacity:
                        form.zodiacWheel.opacity,
                    }}
                  />

                )}


                {/* CONTENT */}

                <div
                  className="
                    relative
                    z-10
                    flex
                    h-full
                    items-center
                    p-5
                  "
                >

                  <div
                    className="
                      max-w-[58%]
                    "
                  >

                    <p
                      className="
                        font-poppins
                        text-[6px]
                        font-semibold
                        uppercase
                        tracking-wider
                        text-[#C98A3D]
                      "
                    >
                      {form.eyebrow}
                    </p>


                    <h3
                      className="
                        mt-2
                        font-playfair
                        text-xl
                        leading-tight
                        text-white
                      "
                    >
                      {form.title ||
                        "Your hero title"}
                    </h3>


                    <p
                      className="
                        mt-2
                        line-clamp-3
                        font-poppins
                        text-[7px]
                        leading-3
                        text-white/65
                      "
                    >
                      {form.description}
                    </p>

                  </div>

                </div>


                {/* HERO IMAGE */}

                {form.image && (

                  <img
                    src={
                      form.image
                    }
                    alt=""
                    className="
                      absolute
                      bottom-0
                      right-0
                      z-10
                      max-h-[80%]
                      max-w-[48%]
                      object-contain
                    "
                  />

                )}


                {/* FLOATING CARD PREVIEWS */}

                {(form.cards || []).map(
                  (card, index) => {

                    if (
                      !card.value &&
                      !card.label
                    ) {
                      return null;
                    }

                    const positions = [
                      "left-[4%] top-[8%]",
                      "right-[4%] top-[30%]",
                      "left-[10%] bottom-[8%]",
                    ];

                    return (
                      <div
                        key={index}
                        className={`
                          absolute
                          z-30
                          ${positions[index]}
                          border
                          border-[#C98A3D]/40
                          bg-[#FFFDF8]
                          px-2
                          py-1.5
                          shadow-md
                        `}
                      >

                        <div
                          className="
                            font-poppins
                            text-[6px]
                            font-semibold
                            text-[#542505]
                          "
                        >
                          {card.value ||
                            "Value"}
                        </div>

                        <div
                          className="
                            font-poppins
                            text-[5px]
                            text-[#542505]/70
                          "
                        >
                          {card.label ||
                            "Label"}
                        </div>

                      </div>
                    );
                  }
                )}

              </div>

            </div>


            {/* SAVE */}

            <button
              type="submit"
              disabled={saving}
              className="
                mt-5
                flex
                h-12
                w-full
                items-center
                justify-center
                bg-[#AA5605]
                font-poppins
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.12em]
                text-white
                transition
                hover:bg-[#8D4503]
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {saving
                ? "Saving..."
                : isNew
                ? "Create Banner"
                : "Save Changes"}
            </button>


            {/* CANCEL */}

            <Link
              to="/admin/hero"
              className="
                mt-2
                flex
                h-11
                items-center
                justify-center
                border
                border-[#8D4503]/15
                font-poppins
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.12em]
                text-[#542505]
                hover:bg-[#F9F3E9]
              "
            >
              Cancel
            </Link>

          </div>

        </aside>

      </form>

    </div>
  );
}