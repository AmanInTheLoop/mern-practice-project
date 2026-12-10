import express from "express";
import dotenv from "dotenv";
import router from "./routes/route.js";
import user from "./routes/user.route.js";
import { connectDB } from "./database/db.js";

const app = express();
dotenv.config();

// database
connectDB();

//routing
app.use(express.json());
app.use("/api", router);
app.use("/api", user);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running.. http://localhost:${PORT}`);
});
