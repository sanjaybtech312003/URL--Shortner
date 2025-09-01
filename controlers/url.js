import { Url } from "../Models/Url.js";
import shortid from "shortid";
export const shorturl = async (req, res) => {
  const longurl = req.body.longurl;
  const shortCode = shortid.generate();
  const shorturl = `http://localhost:1000/${shortCode}`;
  // save to datbase
  const newUrl = new Url({ shortCode, longurl });

  await newUrl.save();
  console.log("short saves", newUrl);
  res.render("index.ejs", { shorturl });
};
export const getOrinalurl = async (req, res) => {
  const shortCode = req.params.shortCode;

  // find on database
  const originalurl = await Url.findOne({ shortCode });
  if (originalurl) {
    res.redirect(originalurl.longurl);
  } else {
    res.json({ message: "inavlid shotcode" });
  }
};
