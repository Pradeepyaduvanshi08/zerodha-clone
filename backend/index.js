require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");

const app = express();
const PORT = process.env.PORT || 3002;
const uri = process.env.MONGODB_URI;

const allowedOrigins = (process.env.FRONTEND_URLS || "")
  .split(",")
  .map(url => url.trim())
  .filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
}));


app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await UserModel.create({ email, password: hashed });
    res.json({ message: "Signup ho gaya!" });
  } catch (err) {
    console.log("Signup error:", err);
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email is already used!" });
    }
    res.status(500).json({ message: "Try again error!" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) return res.status(401).json({ message: "Galat email ya password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000
});

    res.json({ message: "Login ho gaya!" });
  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ message: "Login nahi hua" });
  }
});

app.get("/allHoldings", async (req, res) => {
  res.json(await HoldingsModel.find({}));
});

app.get("/allPositions", async (req, res) => {
  res.json(await PositionsModel.find({}));
});

app.get("/allOrders", async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({});
    res.json(allOrders);
  } catch (err) {
    console.log("Orders error:", err);
    res.status(500).json({ message: "Unable to fetch orders" });
  }
});

app.post("/newOrder", async (req, res) => {
  const { name, qty, price, mode } = req.body;
  await OrdersModel.create({ name, qty, price, mode });
  res.send("Order saved!");
});

app.listen(PORT, async () => {
  console.log(`App started on port ${PORT}!`);
  try {
    await mongoose.connect(uri);
    console.log("DB connected!");
  } catch (err) {
    console.log("DB connection failed:", err.message);
  }
});