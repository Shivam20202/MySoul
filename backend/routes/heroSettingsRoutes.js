import express from "express";

import {
  getHeroSettings,
  updateHeroSettings,
} from "../controllers/heroSettingsController.js";

import {
  protectAdmin,
} from "../middleware/authMiddleware.js";


const router = express.Router();


/* =========================================================
   PUBLIC
========================================================= */

/*
   Public MySoul website needs to read
   the zodiac wheel settings.
*/

router.get(
  "/",
  getHeroSettings
);


/* =========================================================
   ADMIN
========================================================= */

/*
   Only authenticated admins can modify
   the zodiac wheel.
*/

router.put(
  "/",
  protectAdmin,
  updateHeroSettings
);


export default router;