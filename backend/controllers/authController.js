import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Admin from "../models/Admin.js";

/* =========================================================
   CREATE TOKEN
========================================================= */

const createToken = (adminId) => {
  return jwt.sign(
    {
      id: adminId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};


/* =========================================================
   LOGIN
   POST /api/auth/login
========================================================= */

export const loginAdmin = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Email and password are required",
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password",
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message:
          "Admin account is disabled",
      });
    }

    const passwordMatch =
      await bcrypt.compare(
        password,
        admin.password
      );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password",
      });
    }

    const token = createToken(admin._id);

    res.cookie(
      "adminToken",
      token,
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV ===
          "production",
        sameSite:
          process.env.NODE_ENV ===
          "production"
            ? "none"
            : "lax",
        maxAge:
          7 * 24 * 60 * 60 * 1000,
      }
    );

    return res.status(200).json({
      success: true,
      message:
        "Login successful",

      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error(
      "Admin login error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Login failed",
    });
  }
};


/* =========================================================
   CURRENT ADMIN
   GET /api/auth/me
========================================================= */

export const getCurrentAdmin = async (
  req,
  res
) => {
  return res.status(200).json({
    success: true,

    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
};


/* =========================================================
   LOGOUT
   POST /api/auth/logout
========================================================= */

export const logoutAdmin = async (
  req,
  res
) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure:
      process.env.NODE_ENV ===
      "production",
    sameSite:
      process.env.NODE_ENV ===
      "production"
        ? "none"
        : "lax",
  });

  return res.status(200).json({
    success: true,
    message:
      "Logged out successfully",
  });
};