import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadImage,
} from "../controllers/uploadController.js";

import {
  protectAdmin,
} from "../middleware/authMiddleware.js";


const router = express.Router();


/* =========================================================
   UPLOAD IMAGE

   POST /api/uploads/hero
   POST /api/uploads/hero-background
   POST /api/uploads/zodiac
========================================================= */

router.post(
  "/:type",
  protectAdmin,
  upload.single("image"),
  uploadImage
);


export default router;