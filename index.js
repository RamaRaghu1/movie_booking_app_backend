import express from "express";
import bodyParser from "body-parser";
import env from "dotenv";
import mongoose from "mongoose";
import Movie from "./models/movie.model.js";
const app = express();

env.config();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "succesful",
  });
});

app.listen(process.env.PORT, async () => {
  console.log(`server started on port ${process.env.PORT}`);
  try {
    await mongoose.connect(process.env.DB_URL);
      console.log("mongoDB connected succesfully!");
  } catch (err) {
    console.log(`Error: ${err}`);
  }
});
