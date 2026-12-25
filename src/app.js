import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import "dotenv/config";
import { connectMongoDB } from "./db/connectMongoDB.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import { errorHandler } from "./middleware/errorHandler.js";
import studentsRoutes from "./routes/studentsRoutes.js";
import openapiDocument from "./docs/openapi.json" with { type: "json" };

const app = express();
const port = process.env.PORT;

app.use(cors({ origin: "*" }));
app.use(helmet());
// Додає req.body
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));
app.use(studentsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

await connectMongoDB();

app.listen(port, () => {
  console.log(`Web server is running on localhost:${port}`);
});
