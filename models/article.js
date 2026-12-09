// models/article.js

const mongoose = require("mongoose");
const validator = require("validator");

// Blueprint for one saved article
const articleSchema = new mongoose.Schema({
  // The search word the user typed when they found this article
  keyword: { type: String, required: true },

  title: { type: String, required: true },

  // The article description (frontend calls it "text")
  text: { type: String, required: true },

  // Kept as a String because the News API sends dates as text like "2026-12-01T10:00:00Z"
  date: { type: String, required: true },

  // The publisher, like "BBC News"
  source: { type: String, required: true },

  // Link to the full article: must be a real URL
  link: {
    type: String,
    required: true,
    validate: {
      validator(value) {
        return validator.isURL(value); // true = OK, false = reject the save
      },
      message: "You must enter a valid URL",
    },
  },

  // Link to the article's picture: same rule as link
  image: {
    type: String,
    required: true,
    validate: {
      validator(value) {
        return validator.isURL(value);
      },
      message: "You must enter a valid URL",
    },
  },

  // Who saved it. Stores a user's _id, not a copy of the whole user.
  owner: {
    type: mongoose.Schema.Types.ObjectId, // ObjectId = the special id type MongoDB uses for _id
    ref: "user", // "ref" says which model this id points to (must match mongoose.model("user", ...))
    required: true,
    select: false,
  },
});

module.exports = mongoose.model("article", articleSchema);
