import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import productRouter from "./routes/productroutes.js";
import userRouter from "./routes/userRoutes.js";
import jwt from "jsonwebtoken";

const app = express();
app.use(bodyParser.json());

app.use((req, res, next) => {
  const tokenString = req.header("Authorization");
  if (tokenString != null) {
    const token = tokenString.replace("Bearer ", "");
    jwt.verify(token, "kamathiekakdipn", (err, decoded) => {
      if (decoded != null) {
        req.user = decoded;
        next();
      } else {
        res.status(403).json({
          message: "Invalid token",
        });
      }
    });
  }else{
    next();
  }
});

mongoose
  .connect(
    "mongodb+srv://admin:1234@cluster0.sg6hl.mongodb.net/newdb?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(() => {
    console.log("Failed to connect to MongoDB");
  });


app.listen(3001, () => {
  console.log("Server is running on port 3001");
});

app.use("/products", productRouter);
app.use("/users", userRouter);
