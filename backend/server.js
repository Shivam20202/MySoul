import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import heroRoutes from "./routes/heroRoutes.js";
import heroSettingsRoutes from "./routes/heroSettingsRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";


dotenv.config();

const app = express();


/* =========================================================
   CORS
========================================================= */

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",

    credentials: true,
  })
);


/* =========================================================
   BODY PARSERS
========================================================= */

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);

app.use(cookieParser());


/* =========================================================
   STATIC UPLOADS
========================================================= */

app.use(
  "/uploads",
  express.static(
    path.join(
      process.cwd(),
      "uploads"
    )
  )
);


/* =========================================================
   DATABASE
========================================================= */

connectDB();


/* =========================================================
   AUTH
========================================================= */

app.use(
  "/api/auth",
  authRoutes
);


/* =========================================================
   HERO SLIDES
========================================================= */

app.use(
  "/api/hero-slides",
  heroRoutes
);


/* =========================================================
   HERO SETTINGS
========================================================= */

app.use(
  "/api/hero-settings",
  heroSettingsRoutes
);


/* =========================================================
   IMAGE UPLOADS
========================================================= */

app.use(
  "/api/uploads",
  uploadRoutes
);


/* =========================================================
   HEALTH CHECK
========================================================= */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MySoul API is running",
  });
});


/* =========================================================
   404
========================================================= */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});


/* =========================================================
   GLOBAL ERROR HANDLER
========================================================= */

app.use(
  (error, req, res, next) => {
    console.error(
      "Unhandled error:",
      error
    );

    res.status(
      error.statusCode || 500
    ).json({
      success: false,
      message:
        error.message ||
        "Internal server error",
    });
  }
);


/* =========================================================
   SERVER
========================================================= */

const PORT =
  process.env.PORT || 5000;

app.listen(
  PORT,
  () => {
    console.log(
      `MySoul API running on port ${PORT}`
    );
  }
);