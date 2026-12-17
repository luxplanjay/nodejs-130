// import fs from "node:fs/promises";
// import path from "node:path";

// const carsPath = path.join(import.meta.dirname, "cars.json");

// const carsJson = await fs.readFile(carsPath, "utf-8");
// const cars = JSON.parse(carsJson);
// console.log(cars[2].description);

import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const app = express();

app.use(cors({ origin: "*" }));
app.use(helmet());
// Додає req.body
app.use(express.json());

app.use((req, res, next) => {
  console.log("path middleware", req.method, req.url);
  next();
});

app.use((req, res, next) => {
  console.log("time middleware", new Date().toLocaleTimeString());
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello" });
});

app.get("/profile", (req, res) => {
  console.log("get profile controller");
  res.status(200).json({ message: "Profile" });
});

app.get("/posts/:postId", (req, res) => {
  res.status(200).json({ msg: `Post ${req.params.postId}` });
});

app.post("/cars", (req, res) => {
  console.log(req.body);
  res.status(201).json({ message: `Car created ${req.body.brand}` });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  res.status(500).json({
    msg: "Server error",
    error: error.message,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Web server is running on localhost:${process.env.PORT}`);
});
