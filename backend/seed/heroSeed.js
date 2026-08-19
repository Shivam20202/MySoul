import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import HeroSlide from "../models/HeroSlide.js";

dotenv.config();

/* =========================================================
   CLOUDINARY ASSETS
========================================================= */

const ZODIAC_WHEEL =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038847/make-the-zodiac-symbols-20-30--bolder--add-tiny-st__2_-Photoroom.png";

const POOJAN_ARUN_JI =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038896/poojan_arun_ji_b58a123ff7.webp";

const KUNDLI =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038897/kundli_1_fa470f740f.webp";

const PANDIT_REPORT =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038897/pandit_jixsoul_report_d2fbc65e79.webp";

const CAREER =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038896/career_1_d6d550841a.webp";

const RUDRAKSH =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038896/rudraksh_497926a0b9.webp";

const ARUNJI =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038895/arunji_1_0757b0cd78.webp";


/* =========================================================
   COMMON ZODIAC CONFIG
========================================================= */

const zodiacWheel = {
  enabled: true,

  image: ZODIAC_WHEEL,

  // Increased from previous subtle opacity
  opacity: 0.55,
};


/* =========================================================
   TRUST / STATISTIC CARDS
========================================================= */

const trustCards = [
  {
    value: "53+",
    label: "Years of Legacy",
  },
  {
    value: "2L+",
    label: "Consultations Completed",
  },
  {
    value: "98%",
    label: "Positive Feedback",
  },
];


/* =========================================================
   MYSOUL HERO SLIDES
========================================================= */

const heroSlides = [

  /* =======================================================
     SLIDE 1
     KUNDLI / BIRTH CHART
  ======================================================= */

  {
    title:
      "A deeper understanding of your life begins here",

    accent: "",

    eyebrow:
      "VEDIC ASTROLOGY & SPIRITUAL GUIDANCE",

    description:
      "Refined Vedic insights designed to guide your decisions.",

    primaryLabel:
      "Book a Consultation",

    secondaryLabel:
      "Explore Your Reports",

    image: KUNDLI,

    imageAlt:
      "MySoul personalized Kundli and Vedic astrology report",

    imageClass: "",

    background: {
      type: "color",

      value: "#542505",

      overlay: "",
    },

    zodiacWheel: {
      ...zodiacWheel,
    },

    cards: [],

    order: 1,

    active: true,

    duration: 7000,
  },


  /* =======================================================
     SLIDE 2
     PERSONALIZED REPORT
  ======================================================= */

  {
    title:
      "Ancient wisdom. Modern clarity.",

    accent: "",

    eyebrow:
      "PERSONALIZED ASTROLOGY · DEEPER INSIGHT",

    description:
      "Understand your life's patterns with personalized astrological insights created around your unique birth details.",

    primaryLabel:
      "Explore Your Reports",

    secondaryLabel:
      "Begin Your Journey",

    image: PANDIT_REPORT,

    imageAlt:
      "MySoul personalized astrology report",

    imageClass: "",

    background: {
      type: "color",

      value: "#8D4503",

      overlay: "",
    },

    zodiacWheel: {
      ...zodiacWheel,
    },

    cards: [],

    order: 2,

    active: true,

    duration: 7000,
  },


  /* =======================================================
     SLIDE 3
     POOJAN ARUN JI
     
     THIS IS THE SLIDE WITH THE THREE
     FLOATING TRUST CARDS
  ======================================================= */

  {
    title:
      "A deeper understanding of your life begins here",

    accent: "",

    eyebrow:
      "VEDIC ASTROLOGY & SPIRITUAL GUIDANCE",

    description:
      "Refined Vedic insights designed to guide your decisions.",

    primaryLabel:
      "Book a Consultation",

    secondaryLabel:
      "Explore Your Reports",

    image: POOJAN_ARUN_JI,

    imageAlt:
      "Vedic astrologer offering spiritual guidance",

    imageClass: "",

    background: {
      type: "color",

      value: "#542505",

      overlay: "",
    },

    zodiacWheel: {
      ...zodiacWheel,
    },

    /*
      Cards appear around the astrologer:

      Top:
      53+ Years of Legacy

      Right:
      2L+ Consultations Completed

      Bottom:
      98% Positive Feedback
    */

    cards: trustCards,

    order: 3,

    active: true,

    duration: 7000,
  },


  /* =======================================================
     SLIDE 4
     CAREER
  ======================================================= */

  {
    title:
      "Find clarity in your career path.",

    accent: "",

    eyebrow:
      "CAREER · PURPOSE · DIRECTION",

    description:
      "Discover your strengths, opportunities and important life cycles through personalized Vedic astrological guidance.",

    primaryLabel:
      "Explore Career Insights",

    secondaryLabel:
      "Read More",

    image: CAREER,

    imageAlt:
      "MySoul career astrology guidance",

    imageClass: "",

    background: {
      type: "color",

      value: "#8D4503",

      overlay: "",
    },

    zodiacWheel: {
      ...zodiacWheel,
    },

    cards: [],

    order: 4,

    active: true,

    duration: 7000,
  },


  /* =======================================================
     SLIDE 5
     SPIRITUALITY / RUDRAKSHA
  ======================================================= */

  {
    title:
      "Bring ancient wisdom into everyday life.",

    accent: "",

    eyebrow:
      "SPIRITUALITY · REMEDIES · BALANCE",

    description:
      "Explore meaningful spiritual practices and timeless Vedic traditions designed to bring greater balance and awareness to your journey.",

    primaryLabel:
      "Explore Spirituality",

    secondaryLabel:
      "Learn More",

    image: RUDRAKSH,

    imageAlt:
      "Rudraksha representing Vedic spiritual tradition",

    imageClass: "",

    background: {
      type: "color",

      value: "#542505",

      overlay: "",
    },

    zodiacWheel: {
      ...zodiacWheel,
    },

    cards: [],

    order: 5,

    active: true,

    duration: 7000,
  },


  /* =======================================================
     SLIDE 6
     CONSULTATION
  ======================================================= */

  {
    title:
      "Some answers are already written.",

    accent: "",

    eyebrow:
      "EXPERT CONSULTATION · MYSOUL",

    description:
      "Let experienced Vedic astrologers help you understand the patterns, possibilities and opportunities ahead.",

    primaryLabel:
      "Begin Your Journey",

    secondaryLabel:
      "Book a Consultation",

    image: ARUNJI,

    imageAlt:
      "MySoul Vedic astrology consultation",

    imageClass: "",

    background: {
      type: "color",

      value: "#AA5605",

      overlay: "",
    },

    zodiacWheel: {
      ...zodiacWheel,
    },

    cards: [],

    order: 6,

    active: true,

    duration: 7000,
  },
];


/* =========================================================
   SEED DATABASE
========================================================= */

const seedHeroSlides = async () => {
  try {
    await connectDB();

    /*
      Remove existing hero slides
      and replace them with the updated configuration.
    */

    await HeroSlide.deleteMany({});

    await HeroSlide.insertMany(heroSlides);

    console.log(
      "Hero slides seeded successfully"
    );

    console.log(
      `Inserted ${heroSlides.length} hero slides`
    );

    await mongoose.connection.close();

    process.exit(0);

  } catch (error) {

    console.error(
      "Hero seed failed:",
      error
    );

    await mongoose.connection.close();

    process.exit(1);
  }
};


/* =========================================================
   RUN SEED
========================================================= */

seedHeroSlides();