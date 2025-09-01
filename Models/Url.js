import mongoose from "mongoose";
const urlSchema = new mongoose.Schema({
  shortCode: String,
  longurl: String,
});
export const Url = mongoose.model("shortURL", urlSchema);
