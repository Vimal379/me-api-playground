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


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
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
