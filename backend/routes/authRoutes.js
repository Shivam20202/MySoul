import express from "express";

import {
  loginAdmin,
  getCurrentAdmin,
  logoutAdmin,
} from "../controllers/authController.js";

import {
  protectAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();


/* =========================================================
   LOGIN
========================================================= */

router.post(
  "/login",
  loginAdmin
);



/* =========================================================
   CURRENT ADMIN
========================================================= */

router.get(
  "/me",
  protectAdmin,
  getCurrentAdmin
);


/* =========================================================
   LOGOUT
========================================================= */

router.post(
  "/logout",
  protectAdmin,
  logoutAdmin
);


export default router;