import express from "express";
import Items from "./routes/taks.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import notFound from "./middleware/not-found.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();
await connectDB(process.env.MONGO_URI);

const port = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use(express.static("./public"));

app.use("/api/v1/tasks", Items);
app.use(notFound); // the default if there is a fault route
app.use(errorHandler);

app.listen(port, () => console.log("Server up baby"));
