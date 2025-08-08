import express from "express";
import cors from "cors";

import healthRoute from "./routes/health";
import returnRoute from "./routes/returns";
import orderRoute from "./routes/orders";
import validateDeliveryRoute from "./routes/validateDelivery";
import authRoutes from "./routes/authRoutes";
import adminRoutes from "./routes/adminRoutes";
import deliveryRoutes from "./routes/deliveryRoutes";
import sellerRoutes from "./routes/sellerRoutes";


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/health", healthRoute);
app.use("/api/returns", returnRoute);
app.use("/api/orders", orderRoute);
app.use("/api/validate-delivery", validateDeliveryRoute);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/seller", sellerRoutes);


app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
