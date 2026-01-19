import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import projectRoutes from "./routes/projects.routes.js";
import skillsRoutes from "./routes/skills.routes.js";
import searchRoutes from "./routes/search.routes.js";
import workRoutes from "./routes/work.routes.js"
import errorHandler from "./middlewares/errorHandler.js";
import requestLogger from "./middlewares/logger.js";

const app = express();


const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",")
  : [];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow Postman / server-to-server
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.error("❌ CORS blocked:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);


app.use(express.json());
app.use(requestLogger);

app.use("/health", healthRoutes);
app.use("/profile", profileRoutes);
app.use("/projects", projectRoutes);
app.use("/skills", skillsRoutes);
app.use("/search", searchRoutes);
app.use("/work", workRoutes);

app.use(errorHandler);

export default app;
