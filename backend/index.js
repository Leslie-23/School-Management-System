require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const Routes = require("./routes/route.js");

const app = express();
const PORT = process.env.PORT || 8080;

// Which websites may call this API. Comma-separated in CORS_ORIGINS; the defaults cover local work and the live site.
const DEFAULT_ORIGINS = ["http://localhost:3000", "https://school.leslieajayi.com"];
const allowedOrigins = (process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",") : DEFAULT_ORIGINS)
  .map((o) => o.trim())
  .filter(Boolean);

app.set("trust proxy", 1); // behind Caddy

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("NOT CONNECTED TO MONGODB", err.message));

app.use(
  cors({
    origin(origin, cb) {
      // no Origin header = curl, health checks, server-to-server
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true,
    exposedHeaders: ["X-Total-Count"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use(morgan("tiny"));

// 200 only while the database is connected, so a container check tells the truth
app.get("/health", (req, res) => {
  const up = mongoose.connection.readyState === 1;
  res.status(up ? 200 : 503).json({ status: up ? "ok" : "database not connected" });
});

app.use("/", Routes);
app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(PORT, () => {
  console.log(`Server started at port no. ${PORT}`);
});
