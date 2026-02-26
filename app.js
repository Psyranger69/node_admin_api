import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import logger from "./middleware/logger.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/products", productRoutes);



app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});

