import express from "express";
import authRoutes from "routes/authRoutes";
import userRoutes from "routes/userRoutes";
import productRoutes from "routes/productRoutes";
import logger from "middleware/logger";

const app = express();

app.use(express.json);
app.use(logger);

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/products", productRoutes);



app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});

