import mongoose from "mongoose";

/* =========================================================
   FLOATING CARD SCHEMA
========================================================= */

const floatingCardSchema = new mongoose.Schema(
  {
    value: {
      type: String,
      trim: true,
      default: "",
    },

    label: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    _id: false,
  }
);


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
  },
  {
    _id: false,
  }
);


/* =========================================================
   HERO SLIDE SCHEMA
========================================================= */

const heroSlideSchema = new mongoose.Schema(
  {
    /* -------------------------------------------------------
       CONTENT
    ------------------------------------------------------- */

    title: {
      type: String,
      required: true,
      trim: true,
    },

    accent: {
      type: String,
      default: "",
      trim: true,
    },

    eyebrow: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },


    /* -------------------------------------------------------
       BUTTONS
    ------------------------------------------------------- */

    primaryLabel: {
      type: String,
      default: "",
      trim: true,
    },

    secondaryLabel: {
      type: String,
      default: "",
      trim: true,
    },


    /* -------------------------------------------------------
       HERO IMAGE
    ------------------------------------------------------- */

    image: {
      type: String,
      required: true,
      trim: true,
    },

    imageAlt: {
      type: String,
      default: "",
      trim: true,
    },

    imageClass: {
      type: String,
      default: "",
      trim: true,
    },


    /* -------------------------------------------------------
       BACKGROUND
    ------------------------------------------------------- */

    background: {
      type: backgroundSchema,

      default: () => ({
        type: "color",
        value: "#542505",
        overlay: "",
      }),
    },


    /* -------------------------------------------------------
       FLOATING CARDS
    ------------------------------------------------------- */

    cards: {
      type: [floatingCardSchema],
      default: [],
    },


    /* -------------------------------------------------------
       SLIDE SETTINGS
    ------------------------------------------------------- */

    order: {
      type: Number,
      default: 0,
    },

    active: {
      type: Boolean,
      default: true,
    },

    duration: {
      type: Number,
      default: 7000,
      min: 1000,
    },
  },

  {
    timestamps: true,
  }
);


const HeroSlide = mongoose.model(
  "HeroSlide",
  heroSlideSchema
);


export default HeroSlide;