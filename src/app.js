import express from "express";
import indexRoutes from "./routes/index.routes.js";
import cookieParsar from "cookie-parser";

const app = express();

app.use(express.json());

app.use(cookieParsar());

app.use("/api", indexRoutes);


export default app;