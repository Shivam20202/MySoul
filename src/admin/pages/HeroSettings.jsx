import {
  useEffect,
  useState,
} from "react";

import {
  getHeroSettings,
  updateHeroSettings,
} from "../services/heroSettingsApi";

import ImageUpload from "../components/ImageUpload";


/* =========================================================
   CONSTANTS
========================================================= */

const DEFAULT_ZODIAC_IMAGE =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038847/make-the-zodiac-symbols-20-30--bolder--add-tiny-st__2_-Photoroom.png";


/* =========================================================
   DEFAULT SETTINGS
========================================================= */

const defaultSettings = {
  background: {
    type: "color",
    value: "#542505",
    overlay: "",
    overlayOpacity: 0.15,
    position: "center",
    size: "cover",
  },

  zodiacWheel: {
    enabled: true,
    image: DEFAULT_ZODIAC_IMAGE,
    opacity: 0.55,
    size: 850,
    positionX: 50,
    positionY: 50,
  },
};


/* =========================================================
   FIELD LABEL
========================================================= */

function FieldLabel({
  children,
  description,
}) {
  return (
    <div className="mb-2">

      <label
        className="
          font-poppins
          text-xs
          font-semibold
          text-[#542505]
        "
      >
        {children}
      </label>


      {description && (
        <p
          className="
            mt-1
            font-poppins
            text-[10px]
            leading-4
            text-[#542505]/45
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}


/* =========================================================
   HERO SETTINGS
========================================================= */

export default function HeroSettings() {

  const [settings, setSettings] =
    useState(defaultSettings);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");


  /* =======================================================
     LOAD SETTINGS
  ======================================================= */

  useEffect(() => {

    const loadSettings = async () => {

      try {

        setLoading(true);
        setError("");

        const response =
          await getHeroSettings();

        const data =
          response?.data ||
          response?.settings ||
          response;

        if (data) {

          setSettings({
            ...defaultSettings,

            ...data,

            background: {
              ...defaultSettings.background,
              ...(data.background || {}),
            },

            zodiacWheel: {
              ...defaultSettings.zodiacWheel,
              ...(data.zodiacWheel || {}),
            },
          });

        }

      } catch (error) {

        console.error(
          "Hero settings load error:",
          error
        );

        setError(
          error.message ||
          "Failed to load hero settings"
        );

      } finally {

        setLoading(false);

      }

    };


    loadSettings();

  }, []);


  /* =======================================================
     UPDATE BACKGROUND
  ======================================================= */

  const updateBackground = (
    field,
    value
  ) => {

    setSettings(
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
     UPDATE ZODIAC
  ======================================================= */

  const updateZodiac = (
    field,
    value
  ) => {

    setSettings(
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
     SAVE SETTINGS
  ======================================================= */

  const handleSave = async () => {

    try {

      setSaving(true);
      setError("");
      setMessage("");

      const response =
        await updateHeroSettings(
          settings
        );

      const savedData =
        response?.data ||
        response;

      if (savedData) {

        setSettings({
          ...defaultSettings,

          ...savedData,

          background: {
            ...defaultSettings.background,
            ...(savedData.background || {}),
          },

          zodiacWheel: {
            ...defaultSettings.zodiacWheel,
            ...(savedData.zodiacWheel || {}),
          },
        });

      }

      setMessage(
        "Hero settings saved successfully."
      );

    } catch (error) {

      console.error(
        "Hero settings save error:",
        error
      );

      setError(
        error.message ||
        "Failed to save hero settings"
      );

    } finally {

      setSaving(false);

    }

  };


  /* =======================================================
     RESET MESSAGES
  ======================================================= */

  const clearMessages = () => {
    setMessage("");
    setError("");
  };


  /* =======================================================
     BUILD PREVIEW BACKGROUND
  ======================================================= */

  const getPreviewBackground = () => {

    const background =
      settings.background;


    if (
      background.type === "image" &&
      background.value
    ) {

      return {

        backgroundImage:
          `url("${background.value}")`,

        backgroundPosition:
          background.position ||
          "center",

        backgroundSize:
          background.size ||
          "cover",
      };

    }


    if (
      background.type === "gradient" &&
      background.value
    ) {

      return {

        backgroundImage:
          background.value,

        backgroundPosition:
          "center",

        backgroundSize:
          "cover",
      };

    }


    return {

      backgroundColor:
        background.value ||
        "#542505",

    };

  };


  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {

    return (

      <div
        className="
          flex
          min-h-[500px]
          items-center
          justify-center
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
            gap-3
          "
        >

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

          <p
            className="
              font-poppins
              text-xs
              text-[#8D4503]/60
            "
          >
            Loading hero settings...
          </p>

        </div>

      </div>

    );

  }


  /* =======================================================
     UI
  ======================================================= */

  return (

    <div
      className="
        mx-auto
        max-w-[1200px]
        pb-12
      "
    >


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-8">

        <p
          className="
            font-poppins
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.2em]
            text-[#AA5605]
          "
        >
          Configuration
        </p>


        <div
          className="
            mt-2
            flex
            flex-col
            justify-between
            gap-4
            lg:flex-row
            lg:items-end
          "
        >

          <div>

            <h2
              className="
                font-playfair
                text-3xl
                text-[#542505]
                sm:text-4xl
              "
            >
              Hero Settings
            </h2>


            <p
              className="
                mt-2
                max-w-xl
                font-poppins
                text-sm
                leading-6
                text-[#542505]/50
              "
            >
              Manage the global visual appearance
              of the MySoul hero experience.
            </p>

          </div>


          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="
              inline-flex
              h-11
              items-center
              justify-center
              bg-[#AA5605]
              px-6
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
              : "Save Settings"}
          </button>

        </div>

      </div>


      {/* =====================================================
          MESSAGES
      ===================================================== */}

      {message && (

        <div
          className="
            mb-5
            flex
            items-center
            justify-between
            border
            border-green-200
            bg-green-50
            px-4
            py-3
          "
        >

          <p
            className="
              font-poppins
              text-xs
              text-green-700
            "
          >
            {message}
          </p>


          <button
            type="button"
            onClick={clearMessages}
            className="
              font-poppins
              text-xs
              text-green-700
            "
          >
            ×
          </button>

        </div>

      )}


      {error && (

        <div
          className="
            mb-5
            flex
            items-center
            justify-between
            border
            border-red-200
            bg-red-50
            px-4
            py-3
          "
        >

          <p
            className="
              font-poppins
              text-xs
              text-red-700
            "
          >
            {error}
          </p>


          <button
            type="button"
            onClick={clearMessages}
            className="
              font-poppins
              text-xs
              text-red-700
            "
          >
            ×
          </button>

        </div>

      )}


      {/* =====================================================
          LIVE PREVIEW
      ===================================================== */}

      <section
        className="
          mb-8
          overflow-hidden
          border
          border-[#8D4503]/10
          bg-white
        "
      >

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-[#8D4503]/10
            px-5
            py-4
            sm:px-6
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
              Live Preview
            </p>


            <h3
              className="
                mt-1
                font-playfair
                text-xl
                text-[#542505]
              "
            >
              Hero Appearance
            </h3>

          </div>


          <span
            className="
              hidden
              font-poppins
              text-[9px]
              uppercase
              tracking-[0.12em]
              text-[#542505]/35
              sm:block
            "
          >
            Approximate preview
          </span>

        </div>


        {/* PREVIEW STAGE */}

        <div
          className="
            relative
            min-h-[360px]
            overflow-hidden
            sm:min-h-[430px]
            lg:min-h-[500px]
          "
          style={
            getPreviewBackground()
          }
        >


          {/* BACKGROUND OVERLAY */}

          {settings.background.overlay && (

            <div
              className="
                absolute
                inset-0
              "
              style={{
                background:
                  settings.background.overlay,

                opacity:
                  Number(
                    settings.background
                      .overlayOpacity
                  ),
              }}
            />

          )}


          {/* ZODIAC */}

          {settings.zodiacWheel.enabled &&
            settings.zodiacWheel.image && (

            <img
              src={
                settings.zodiacWheel.image
              }
              alt=""
              className="
                pointer-events-none
                absolute
                max-w-none
                object-contain
              "
              style={{
                width:
                  `${settings.zodiacWheel.size}px`,

                left:
                  `${settings.zodiacWheel.positionX}%`,

                top:
                  `${settings.zodiacWheel.positionY}%`,

                transform:
                  "translate(-50%, -50%)",

                opacity:
                  settings.zodiacWheel.opacity,
              }}
            />

          )}


          {/* CONTENT MOCKUP */}

          <div
            className="
              relative
              z-10
              flex
              min-h-[360px]
              items-center
              px-6
              sm:min-h-[430px]
              sm:px-10
              lg:min-h-[500px]
              lg:px-16
            "
          >

            <div
              className="
                max-w-[520px]
              "
            >

              <div
                className="
                  mb-4
                  inline-flex
                  border
                  border-[#C98A3D]/60
                  px-3
                  py-1.5
                "
              >

                <span
                  className="
                    font-poppins
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-white/90
                  "
                >
                  Vedic Wisdom · Personal Guidance
                </span>

              </div>


              <h3
                className="
                  max-w-[500px]
                  font-playfair
                  text-3xl
                  font-semibold
                  leading-[1.05]
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Your stars have a story to tell.
              </h3>


              <p
                className="
                  mt-4
                  max-w-[420px]
                  font-poppins
                  text-xs
                  leading-6
                  text-white/70
                  sm:text-sm
                "
              >
                Discover the patterns,
                possibilities and cycles
                shaping your journey.
              </p>


              <div
                className="
                  mt-6
                  flex
                  gap-2
                "
              >

                <span
                  className="
                    bg-[#DDA945]
                    px-4
                    py-2.5
                    font-poppins
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.08em]
                    text-white
                  "
                >
                  Explore Your Chart
                </span>


                <span
                  className="
                    border
                    border-white/35
                    px-4
                    py-2.5
                    font-poppins
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.08em]
                    text-white
                  "
                >
                  Explore Reports
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BACKGROUND SETTINGS
      ===================================================== */}

      <section
        className="
          mb-8
          border
          border-[#8D4503]/10
          bg-white
          p-6
          sm:p-8
        "
      >

        <div
          className="
            border-b
            border-[#8D4503]/10
            pb-6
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
            Global visual
          </p>


          <h3
            className="
              mt-2
              font-playfair
              text-2xl
              text-[#542505]
            "
          >
            Hero Background
          </h3>


          <p
            className="
              mt-2
              max-w-lg
              font-poppins
              text-xs
              leading-5
              text-[#542505]/45
            "
          >
            Control the background shared across
            all hero banners.
          </p>

        </div>


        <div
          className="
            mt-7
            space-y-7
          "
        >

          {/* TYPE */}

          <div>

            <FieldLabel>
              Background Type
            </FieldLabel>


            <select
              value={
                settings.background.type
              }
              onChange={(event) =>
                updateBackground(
                  "type",
                  event.target.value
                )
              }
              className="
                h-12
                w-full
                border
                border-[#8D4503]/15
                bg-white
                px-4
                font-poppins
                text-sm
                text-[#542505]
                outline-none
                transition
                focus:border-[#AA5605]
                focus:ring-2
                focus:ring-[#AA5605]/10
                sm:max-w-[420px]
              "
            >

              <option value="color">
                Solid Color
              </option>

              <option value="image">
                Background Image
              </option>

              <option value="gradient">
                CSS Gradient
              </option>

            </select>

          </div>


          {/* VALUE */}

          {settings.background.type ===
          "image" ? (

            <ImageUpload
              type="hero-background"
              value={
                settings.background.value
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

              <FieldLabel
                description={
                  settings.background.type ===
                  "gradient"
                    ? "Example: linear-gradient(135deg, #542505, #AA5605)"
                    : "Use a HEX color such as #542505."
                }
              >
                {settings.background.type ===
                "gradient"
                  ? "Gradient"
                  : "Background Color"}
              </FieldLabel>


              <div
                className="
                  flex
                  gap-3
                "
              >

                {settings.background.type ===
                  "color" && (

                  <input
                    type="color"
                    value={
                      settings.background.value ||
                      "#542505"
                    }
                    onChange={(event) =>
                      updateBackground(
                        "value",
                        event.target.value
                      )
                    }
                    className="
                      h-12
                      w-14
                      cursor-pointer
                      border
                      border-[#8D4503]/15
                      bg-white
                      p-1
                    "
                  />

                )}


                <input
                  type="text"
                  value={
                    settings.background.value
                  }
                  onChange={(event) =>
                    updateBackground(
                      "value",
                      event.target.value
                    )
                  }
                  placeholder={
                    settings.background.type ===
                    "gradient"
                      ? "linear-gradient(135deg, #542505, #AA5605)"
                      : "#542505"
                  }
                  className="
                    h-12
                    flex-1
                    border
                    border-[#8D4503]/15
                    px-4
                    font-poppins
                    text-sm
                    text-[#542505]
                    outline-none
                    transition
                    focus:border-[#AA5605]
                    focus:ring-2
                    focus:ring-[#AA5605]/10
                  "
                />

              </div>

            </div>

          )}


          {/* IMAGE POSITION */}

          {settings.background.type ===
            "image" && (

            <div
              className="
                grid
                gap-6
                sm:grid-cols-2
              "
            >

              {/* POSITION */}

              <div>

                <FieldLabel>
                  Background Position
                </FieldLabel>


                <select
                  value={
                    settings.background.position
                  }
                  onChange={(event) =>
                    updateBackground(
                      "position",
                      event.target.value
                    )
                  }
                  className="
                    h-12
                    w-full
                    border
                    border-[#8D4503]/15
                    bg-white
                    px-4
                    font-poppins
                    text-sm
                    text-[#542505]
                    outline-none
                    focus:border-[#AA5605]
                  "
                >

                  <option value="center">
                    Center
                  </option>

                  <option value="center top">
                    Center Top
                  </option>

                  <option value="center bottom">
                    Center Bottom
                  </option>

                  <option value="left center">
                    Left Center
                  </option>

                  <option value="right center">
                    Right Center
                  </option>

                </select>

              </div>


              {/* SIZE */}

              <div>

                <FieldLabel>
                  Background Size
                </FieldLabel>


                <select
                  value={
                    settings.background.size
                  }
                  onChange={(event) =>
                    updateBackground(
                      "size",
                      event.target.value
                    )
                  }
                  className="
                    h-12
                    w-full
                    border
                    border-[#8D4503]/15
                    bg-white
                    px-4
                    font-poppins
                    text-sm
                    text-[#542505]
                    outline-none
                    focus:border-[#AA5605]
                  "
                >

                  <option value="cover">
                    Cover
                  </option>

                  <option value="contain">
                    Contain
                  </option>

                  <option value="100% 100%">
                    Stretch
                  </option>

                </select>

              </div>

            </div>

          )}


          {/* OVERLAY */}

          <div>

            <FieldLabel
              description="
                Optional CSS color or gradient placed above the background.
              "
            >
              Background Overlay
            </FieldLabel>


            <input
              type="text"
              value={
                settings.background.overlay
              }
              onChange={(event) =>
                updateBackground(
                  "overlay",
                  event.target.value
                )
              }
              placeholder="rgba(84,37,5,0.25)"
              className="
                h-12
                w-full
                border
                border-[#8D4503]/15
                px-4
                font-poppins
                text-sm
                text-[#542505]
                outline-none
                focus:border-[#AA5605]
                focus:ring-2
                focus:ring-[#AA5605]/10
              "
            />

          </div>


          {/* OVERLAY OPACITY */}

          <div>

            <div
              className="
                mb-3
                flex
                items-center
                justify-between
              "
            >

              <FieldLabel>
                Overlay Opacity
              </FieldLabel>


              <span
                className="
                  font-poppins
                  text-xs
                  font-semibold
                  text-[#AA5605]
                "
              >
                {Math.round(
                  Number(
                    settings.background
                      .overlayOpacity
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
                settings.background
                  .overlayOpacity
              }
              onChange={(event) =>
                updateBackground(
                  "overlayOpacity",
                  Number(
                    event.target.value
                  )
                )
              }
              className="
                w-full
                accent-[#AA5605]
              "
            />


            <div
              className="
                mt-2
                flex
                justify-between
                font-poppins
                text-[9px]
                text-[#542505]/35
              "
            >
              <span>None</span>
              <span>Strong</span>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          ZODIAC SETTINGS
      ===================================================== */}

      <section
        className="
          border
          border-[#8D4503]/10
          bg-white
          p-6
          sm:p-8
        "
      >

        <div
          className="
            border-b
            border-[#8D4503]/10
            pb-6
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
            Global visual
          </p>


          <h3
            className="
              mt-2
              font-playfair
              text-2xl
              text-[#542505]
            "
          >
            Zodiac Wheel
          </h3>


          <p
            className="
              mt-2
              max-w-lg
              font-poppins
              text-xs
              leading-5
              text-[#542505]/45
            "
          >
            This zodiac wheel is stored once and
            can be used as a permanent visual layer
            across every hero banner.
          </p>

        </div>


        <div
          className="
            mt-7
            space-y-7
          "
        >

          {/* ENABLE */}

          <label
            className="
              flex
              cursor-pointer
              items-center
              justify-between
              border
              border-[#8D4503]/10
              p-4
            "
          >

            <div>

              <p
                className="
                  font-poppins
                  text-sm
                  font-semibold
                  text-[#542505]
                "
              >
                Display zodiac wheel
              </p>


              <p
                className="
                  mt-1
                  font-poppins
                  text-[10px]
                  text-[#542505]/45
                "
              >
                Show the wheel behind hero content.
              </p>

            </div>


            <input
              type="checkbox"
              checked={
                settings.zodiacWheel.enabled
              }
              onChange={(event) =>
                updateZodiac(
                  "enabled",
                  event.target.checked
                )
              }
              className="
                h-5
                w-5
                accent-[#AA5605]
              "
            />

          </label>


          {/* IMAGE UPLOAD */}

          <ImageUpload
            type="zodiac"
            value={
              settings.zodiacWheel.image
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
                mb-3
                flex
                items-center
                justify-between
              "
            >

              <div>

                <p
                  className="
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Opacity
                </p>


                <p
                  className="
                    mt-1
                    font-poppins
                    text-[10px]
                    text-[#542505]/45
                  "
                >
                  Control how visible the wheel is.
                </p>

              </div>


              <span
                className="
                  font-poppins
                  text-xs
                  font-semibold
                  text-[#AA5605]
                "
              >
                {Math.round(
                  Number(
                    settings.zodiacWheel.opacity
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
                settings.zodiacWheel.opacity
              }
              onChange={(event) =>
                updateZodiac(
                  "opacity",
                  Number(
                    event.target.value
                  )
                )
              }
              className="
                w-full
                accent-[#AA5605]
              "
            />


            <div
              className="
                mt-2
                flex
                justify-between
                font-poppins
                text-[9px]
                text-[#542505]/35
              "
            >
              <span>Subtle</span>
              <span>Strong</span>
            </div>

          </div>


          {/* SIZE */}

          <div>

            <div
              className="
                mb-3
                flex
                items-center
                justify-between
              "
            >

              <div>

                <p
                  className="
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Wheel Size
                </p>


                <p
                  className="
                    mt-1
                    font-poppins
                    text-[10px]
                    text-[#542505]/45
                  "
                >
                  Control the diameter of the
                  zodiac wheel.
                </p>

              </div>


              <span
                className="
                  font-poppins
                  text-xs
                  font-semibold
                  text-[#AA5605]
                "
              >
                {
                  settings.zodiacWheel.size
                }
                px
              </span>

            </div>


            <input
              type="range"
              min="300"
              max="1500"
              step="10"
              value={
                settings.zodiacWheel.size
              }
              onChange={(event) =>
                updateZodiac(
                  "size",
                  Number(
                    event.target.value
                  )
                )
              }
              className="
                w-full
                accent-[#AA5605]
              "
            />


            <div
              className="
                mt-2
                flex
                justify-between
                font-poppins
                text-[9px]
                text-[#542505]/35
              "
            >
              <span>300px</span>
              <span>1500px</span>
            </div>

          </div>


          {/* POSITION */}

          <div
            className="
              grid
              gap-7
              sm:grid-cols-2
            "
          >

            {/* X */}

            <div>

              <div
                className="
                  mb-3
                  flex
                  items-center
                  justify-between
                "
              >

                <p
                  className="
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Horizontal Position
                </p>


                <span
                  className="
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#AA5605]
                  "
                >
                  {
                    settings.zodiacWheel
                      .positionX
                  }
                  %
                </span>

              </div>


              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={
                  settings.zodiacWheel
                    .positionX
                }
                onChange={(event) =>
                  updateZodiac(
                    "positionX",
                    Number(
                      event.target.value
                    )
                  )
                }
                className="
                  w-full
                  accent-[#AA5605]
                "
              />


              <div
                className="
                  mt-2
                  flex
                  justify-between
                  font-poppins
                  text-[9px]
                  text-[#542505]/35
                "
              >
                <span>Left</span>
                <span>Right</span>
              </div>

            </div>


            {/* Y */}

            <div>

              <div
                className="
                  mb-3
                  flex
                  items-center
                  justify-between
                "
              >

                <p
                  className="
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#542505]
                  "
                >
                  Vertical Position
                </p>


                <span
                  className="
                    font-poppins
                    text-xs
                    font-semibold
                    text-[#AA5605]
                  "
                >
                  {
                    settings.zodiacWheel
                      .positionY
                  }
                  %
                </span>

              </div>


              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={
                  settings.zodiacWheel
                    .positionY
                }
                onChange={(event) =>
                  updateZodiac(
                    "positionY",
                    Number(
                      event.target.value
                    )
                  )
                }
                className="
                  w-full
                  accent-[#AA5605]
                "
              />


              <div
                className="
                  mt-2
                  flex
                  justify-between
                  font-poppins
                  text-[9px]
                  text-[#542505]/35
                "
              >
                <span>Top</span>
                <span>Bottom</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM SAVE
      ===================================================== */}

      <div
        className="
          mt-6
          flex
          justify-end
        "
      >

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="
            h-12
            min-w-[170px]
            bg-[#AA5605]
            px-7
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
            : "Save Hero Settings"}
        </button>

      </div>

    </div>

  );
}