import express from "express";
import cors from "cors";

import searchRoutes from "./routes/searchRoutes.js";

const app = express();

app.use(express.json());

app.use(cors({
  origin: ["http://localhost:5173"],
  methods: ["GET", "POST"]
}));

app.use("/", searchRoutes);

export default app;
