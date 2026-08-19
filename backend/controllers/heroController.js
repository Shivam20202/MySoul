import HeroSlide from "../models/HeroSlide.js";

/* =========================================================
   GET ALL HERO SLIDES
   PUBLIC
   GET /api/hero-slides
========================================================= */

export const getHeroSlides = async (req, res) => {
  try {
    const slides = await HeroSlide.find({
      active: true,
    }).sort({
      order: 1,
    });

    res.status(200).json({
      success: true,
      count: slides.length,
      data: slides,
    });
  } catch (error) {
    console.error(
      "Get hero slides error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch hero slides",
    });
  }
};


/* =========================================================
   GET ALL HERO SLIDES FOR ADMIN
   PROTECTED
   GET /api/hero-slides/admin
========================================================= */

export const getAdminHeroSlides = async (
  req,
  res
) => {
  try {
    const slides = await HeroSlide.find().sort({
      order: 1,
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      count: slides.length,
      data: slides,
    });
  } catch (error) {
    console.error(
      "Get admin hero slides error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch admin hero slides",
    });
  }
};


/* =========================================================
   GET SINGLE HERO SLIDE
   PROTECTED
   GET /api/hero-slides/:id
========================================================= */

export const getHeroSlideById = async (
  req,
  res
) => {
  try {
    const slide = await HeroSlide.findById(
      req.params.id
    );

    if (!slide) {
      return res.status(404).json({
        success: false,
        message: "Hero slide not found",
      });
    }

    res.status(200).json({
      success: true,
      data: slide,
    });
  } catch (error) {
    console.error(
      "Get hero slide error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch hero slide",
    });
  }
};


/* =========================================================
   CREATE HERO SLIDE
   PROTECTED
   POST /api/hero-slides
========================================================= */

export const createHeroSlide = async (
  req,
  res
) => {
  try {
    const {
      title,
      accent,
      eyebrow,
      description,
      primaryLabel,
      secondaryLabel,
      image,
      imageAlt,
      imageClass,
      background,
      zodiacWheel,
      cards,
      order,
      active,
      duration,
    } = req.body;

    if (
      !title ||
      !eyebrow ||
      !description ||
      !primaryLabel ||
      !secondaryLabel ||
      !image
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Title, eyebrow, description, buttons and image are required",
      });
    }

    const slide =
      await HeroSlide.create({
        title,
        accent: accent || "",
        eyebrow,
        description,
        primaryLabel,
        secondaryLabel,

        image,
        imageAlt: imageAlt || "",
        imageClass: imageClass || "",

        background:
          background || {
            type: "color",
            value: "#542505",
            overlay: "",
          },

        zodiacWheel:
          zodiacWheel || {
            enabled: true,
            image: "",
            opacity: 0.75,
          },

        cards: cards || [],

        order:
          order !== undefined
            ? order
            : 1,

        active:
          active !== undefined
            ? active
            : true,

        duration:
          duration !== undefined
            ? duration
            : 7000,
      });

    return res.status(201).json({
      success: true,
      message:
        "Hero slide created successfully",
      data: slide,
    });

  } catch (error) {
    console.error(
      "Create hero slide error:",
      error
    );

    return res.status(400).json({
      success: false,
      message:
        error.message ||
        "Failed to create hero slide",
    });
  }
};


/* =========================================================
   UPDATE HERO SLIDE
   PROTECTED
   PUT /api/hero-slides/:id
========================================================= */

export const updateHeroSlide = async (
  req,
  res
) => {
  try {
    const slide =
      await HeroSlide.findByIdAndUpdate(
        req.params.id,
        {
          $set: req.body,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!slide) {
      return res.status(404).json({
        success: false,
        message: "Hero slide not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Hero slide updated successfully",
      data: slide,
    });
  } catch (error) {
    console.error(
      "Update hero slide error:",
      error
    );

    res.status(400).json({
      success: false,
      message:
        error.message ||
        "Failed to update hero slide",
    });
  }
};


/* =========================================================
   DELETE HERO SLIDE
   PROTECTED
   DELETE /api/hero-slides/:id
========================================================= */

export const deleteHeroSlide = async (
  req,
  res
) => {
  try {
    const slide =
      await HeroSlide.findByIdAndDelete(
        req.params.id
      );

    if (!slide) {
      return res.status(404).json({
        success: false,
        message: "Hero slide not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Hero slide deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete hero slide error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to delete hero slide",
    });
  }
};


/* =========================================================
   TOGGLE HERO SLIDE STATUS
   PROTECTED
   PATCH /api/hero-slides/:id/status
========================================================= */

export const toggleHeroSlideStatus = async (
  req,
  res
) => {
  try {
    const slide =
      await HeroSlide.findById(
        req.params.id
      );

    if (!slide) {
      return res.status(404).json({
        success: false,
        message: "Hero slide not found",
      });
    }

    slide.active = !slide.active;

    await slide.save();

    res.status(200).json({
      success: true,
      message:
        `Hero slide ${
          slide.active
            ? "activated"
            : "deactivated"
        } successfully`,
      data: slide,
    });
  } catch (error) {
    console.error(
      "Toggle hero slide status error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to update hero slide status",
    });
  }
};