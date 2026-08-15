import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import activityLogRoutes from "./routes/activityLogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import postRoutes from "./routes/postRoutes.js";

const app = express();

const allowedOrigins = [
	process.env.CLIENT_URL,
	process.env.ADMIN_URL,
	"http://localhost:5173",
	"http://localhost:5174",
].filter(Boolean);

app.use(
	cors({
		origin: (origin, callback) => {
			if (!origin || allowedOrigins.includes(origin)) {
				return callback(null, true);
			}

			return callback(new Error(`Not allowed by CORS: ${origin}`));
		},
		credentials: true,
	}),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
	return res.status(200).json({
		success: true,
		message: "WooJin API is running.",
	});
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/activity-logs", activityLogRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/posts", postRoutes);

app.use(errorMiddleware);

export default app;
