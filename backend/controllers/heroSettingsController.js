import HeroSettings from "../models/HeroSettings.js";


/* =========================================================
   GET HERO SETTINGS
   PUBLIC

   GET /api/hero-settings
========================================================= */

export const getHeroSettings = async (
  req,
  res
) => {
  try {
    const settings =
      await HeroSettings.findOne({
        name: "default",
      });

    if (!settings) {
      return res.status(404).json({
        success: false,
        message:
          "Hero settings not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error(
      "Get hero settings error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch hero settings",
    });
  }
};


/* =========================================================
   UPDATE HERO SETTINGS
   ADMIN ONLY

   PUT /api/hero-settings
========================================================= */

/* =========================================================
   UPDATE HERO SETTINGS
   ADMIN ONLY

   PUT /api/hero-settings
========================================================= */

export const updateHeroSettings = async (
  req,
  res
) => {
  try {
    const {
      background,
      zodiacWheel,
    } = req.body;

    /* -------------------------------------------------------
       VALIDATION
    ------------------------------------------------------- */

    if (!background && !zodiacWheel) {
      return res.status(400).json({
        success: false,
        message:
          "Background or zodiacWheel data is required",
      });
    }


    /* -------------------------------------------------------
       BUILD UPDATE OBJECT
    ------------------------------------------------------- */

    const updateData = {};

    if (background) {
      updateData.background =
        background;
    }

    if (zodiacWheel) {
      updateData.zodiacWheel =
        zodiacWheel;
    }


    /* -------------------------------------------------------
       UPDATE DATABASE
    ------------------------------------------------------- */

    const settings =
      await HeroSettings.findOneAndUpdate(
        {
          name: "default",
        },

        {
          $set: updateData,
        },

        {
          new: true,
          runValidators: true,
          upsert: true,
          setDefaultsOnInsert: true,
        }
      );


    /* -------------------------------------------------------
       RESPONSE
    ------------------------------------------------------- */

    return res.status(200).json({
      success: true,

      message:
        "Hero settings updated successfully",

      data: settings,
    });

  } catch (error) {
    console.error(
      "Update hero settings error:",
      error
    );

    return res.status(400).json({
      success: false,

      message:
        error.message ||
        "Failed to update hero settings",
    });
  }
};