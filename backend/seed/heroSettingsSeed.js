import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import HeroSettings from "../models/HeroSettings.js";

dotenv.config();


/* =========================================================
   PERMANENT ZODIAC WHEEL
========================================================= */

const ZODIAC_WHEEL =
  "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038847/make-the-zodiac-symbols-20-30--bolder--add-tiny-st__2_-Photoroom.png";


/* =========================================================
   DEFAULT HERO SETTINGS
========================================================= */
const heroSettings = {
  name: "default",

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

    image:
      "https://res.cloudinary.com/dqhkgldu/image/upload/v1787038847/make-the-zodiac-symbols-20-30--bolder--add-tiny-st__2_-Photoroom.png",

    opacity: 0.55,

    size: 850,

    positionX: 50,

    positionY: 50,
  },
};


/* =========================================================
   SEED HERO SETTINGS
========================================================= */

const seedHeroSettings = async () => {
  try {
    await connectDB();

    const settings =
      await HeroSettings.findOneAndUpdate(
        {
          name: "default",
        },

        {
          $set: heroSettings,
        },

        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      );

    console.log(
      "Hero settings seeded successfully"
    );

    console.log(
      "Zodiac wheel:",
      settings.zodiacWheel.image
    );

    console.log(
      "Zodiac opacity:",
      settings.zodiacWheel.opacity
    );

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error(
      "Hero settings seed failed:",
      error
    );

    await mongoose.connection.close();

    process.exit(1);
  }
};


seedHeroSettings();