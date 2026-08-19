import mongoose from "mongoose";


/* =========================================================
   BACKGROUND SCHEMA
========================================================= */

const backgroundSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "color",
        "image",
        "gradient",
      ],
      default: "color",
    },

    value: {
      type: String,
      default: "#542505",
      trim: true,
    },

    overlay: {
      type: String,
      default: "",
      trim: true,
    },

    overlayOpacity: {
      type: Number,
      default: 0.15,
      min: 0,
      max: 1,
    },

    position: {
      type: String,
      default: "center",
      trim: true,
    },

    size: {
      type: String,
      default: "cover",
      trim: true,
    },
  },
  {
    _id: false,
  }
);


/* =========================================================
   ZODIAC WHEEL SCHEMA
========================================================= */

const zodiacWheelSchema =
  new mongoose.Schema(
    {
      enabled: {
        type: Boolean,
        default: true,
      },

      image: {
        type: String,
        required: true,
        trim: true,
      },

      opacity: {
        type: Number,
        default: 0.55,
        min: 0,
        max: 1,
      },

      size: {
        type: Number,
        default: 850,
        min: 300,
        max: 1500,
      },

      positionX: {
        type: Number,
        default: 50,
        min: 0,
        max: 100,
      },

      positionY: {
        type: Number,
        default: 50,
        min: 0,
        max: 100,
      },
    },
    {
      _id: false,
    }
  );


/* =========================================================
   HERO SETTINGS SCHEMA
========================================================= */

const heroSettingsSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        unique: true,
        default: "default",
        trim: true,
      },


      /* -------------------------------------------------------
         GLOBAL BACKGROUND
      ------------------------------------------------------- */

      background: {
        type: backgroundSchema,

        default: () => ({
          type: "color",

          value: "#542505",

          overlay: "",

          overlayOpacity: 0.15,

          position: "center",

          size: "cover",
        }),
      },


      /* -------------------------------------------------------
         GLOBAL ZODIAC WHEEL
      ------------------------------------------------------- */

      zodiacWheel: {
        type: zodiacWheelSchema,

        required: true,

        default: () => ({
          enabled: true,

          image:
            "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038847/make-the-zodiac-symbols-20-30--bolder--add-tiny-st__2_-Photoroom.png",

          opacity: 0.55,

          size: 850,

          positionX: 50,

          positionY: 50,
        }),
      },
    },

    {
      timestamps: true,
    }
  );


const HeroSettings =
  mongoose.model(
    "HeroSettings",
    heroSettingsSchema
  );


export default HeroSettings;