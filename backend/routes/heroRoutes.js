import express from "express";

import {
  getHeroSlides,
  getAdminHeroSlides,
  getHeroSlideById,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
  toggleHeroSlideStatus,
} from "../controllers/heroController.js";

import {
  protectAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();


/* =========================================================
   PUBLIC
========================================================= */

router.get(
  "/",
  getHeroSlides
);


/* =========================================================
   ADMIN
========================================================= */

router.get(
  "/admin",
  protectAdmin,
  getAdminHeroSlides
);


router.get(
  "/:id",
  protectAdmin,
  getHeroSlideById
);


router.post(
  "/",
  protectAdmin,
  createHeroSlide
);


router.put(
  "/:id",
  protectAdmin,
  updateHeroSlide
);


router.delete(
  "/:id",
  protectAdmin,
  deleteHeroSlide
);


router.patch(
  "/:id/status",
  protectAdmin,
  toggleHeroSlideStatus
);


export default router;