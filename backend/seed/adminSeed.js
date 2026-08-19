import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";

dotenv.config();


const seedAdmin = async () => {
  try {
    await connectDB();

    const email =
      process.env.ADMIN_EMAIL;

    const password =
      process.env.ADMIN_PASSWORD;

    const name =
      process.env.ADMIN_NAME ||
      "MySoul Admin";

    if (!email || !password) {
      throw new Error(
        "ADMIN_EMAIL and ADMIN_PASSWORD are required in .env"
      );
    }

    const existingAdmin =
      await Admin.findOne({
        email: email.toLowerCase(),
      });

    if (existingAdmin) {
      console.log(
        "Admin already exists."
      );

      await mongoose.connection.close();

      process.exit(0);
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        12
      );

    await Admin.create({
      name,
      email:
        email.toLowerCase(),
      password:
        hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log(
      "Admin created successfully."
    );

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error(
      "Admin seed failed:",
      error
    );

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedAdmin();