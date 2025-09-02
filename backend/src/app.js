import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRoutes from "./routes/user.routes.js";
import noteRoutes from "./routes/notes.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.use("/api/user", userRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/auth", authRoutes);

export default app;