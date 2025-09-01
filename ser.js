import express from "express";
import mongoose from "mongoose";
import { shorturl, getOrinalurl } from "./controlers/url.js";

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));

// connect MongoDB
mongoose
  .connect(
    "mongodb+srv://sanjayaagri2003_db_user:sanjayaagri2003_db_user@cluster0.lzrjhsh.mongodb.net/",
    { dbName: "NodeJs_course" }
  )
  .then(() => console.log("mongodb connected"))
  .catch((err) => console.log("error", err));

// rendering the ejs file
app.get("/", (req, res) => {
  res.render("index.ejs", { shorturl: null });
});

// shortening url logic
app.post("/short", shorturl);
// after submitting the details, it will be stored in shorturl
// and handled inside url.js

// redirect to original url using short code : dynamiv routing
app.get("/:shortCode", getOrinalurl);

const port = 1000;
app.listen(port, () => console.log(`server at ${port}`));
