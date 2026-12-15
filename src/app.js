// import fs from "node:fs/promises";
// import path from "node:path";

// const carsPath = path.join(import.meta.dirname, "cars.json");

// const carsJson = await fs.readFile(carsPath, "utf-8");
// const cars = JSON.parse(carsJson);
// console.log(cars[2].description);

import express from "express";

const app = express();

// GET localhost:3005/
// localhost:3005 - host
// / - pathname
app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello" });
});

// GET locahost:3005/profile
// localhost:3005 - host
// /profile - pathname
// endpoint
app.get("/profile", (req, res) => {
  res.status(200).json({ message: "Profile" });
});

// GET /posts/1 /posts/2 /posts/3
// У Next.js app/posts/[postId]/page.tsx
// У решта світу /posts/:postId
app.get("/posts/:postId", (req, res) => {
  // ......

  res.status(200).json({ msg: `Post ${req.params.postId}` });
});

// GET /cars?brand=honda
app.get("/cars", (req, res) => {
  res.status(200).json({ msg: `Car ${req.query.brand}` });
});

app.listen(3005, () => {
  console.log("Web server is running on localhost:3005");
});
