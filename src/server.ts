import express from 'express';

import cors from 'cors';

import userRoutes from "./router/userRoutes";
import categoryRoutes from "./router/categoryRoutes";
import productRoutes from "./router/productRoutes";
import corsOptions from "./config/cors-options";

const app = express();

app.use(cors(corsOptions))

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);

export default app;