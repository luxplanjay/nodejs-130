import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const app = express();
const port = process.env.PORT;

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
  throw new Error("Very bad error!");
  res.status(200).json({ message: "Hello" });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";

  res.status(500).json({
    message: isProd ? "Something went wrong 😑" : error.stack,
  });
});

app.listen(port, () => {
  console.log(`Web server is running on localhost:${port}`);
});
