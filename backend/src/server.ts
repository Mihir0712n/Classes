import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env";
import { apiRouter } from "./routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));

app.use("/api", apiRouter);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Mihir Academy API running on http://localhost:${env.port}`);
});
