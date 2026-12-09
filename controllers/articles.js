// controllers/articles.js

const Article = require("../models/article");
const BadRequestError = require("../middlewares/errors/BadRequestError");
const NotFoundError = require("../middlewares/errors/NotFoundError");
const ForbiddenError = require("../middlewares/errors/ForbiddenError");

// GET /articles: only the logged-in user's articles
const getArticles = (req, res, next) => {
  // find({ owner: id }) = "give me every article whose owner is this id"
  Article.find({ owner: req.user._id }) // req.user was set by auth.js
    .then((articles) => res.status(200).send(articles))
    .catch(next); // shortcut for .catch((err) => next(err))
};

// POST /articles: save a new article for the logged-in user
const createArticle = (req, res, next) => {
  const { keyword, title, text, date, source, link, image } = req.body;

  Article.create({
    keyword,
    title,
    text,
    date,
    source,
    link,
    image,
    owner: req.user._id,
  })
    .then((article) => res.status(201).send(article))
    .catch((err) => {
      // The model's rules failed (for example, a bad URL)
      if (err.name === "ValidationError") {
        return next(new BadRequestError("Invalid article data"));
      }
      return next(err);
    });
};

// DELETE /articles/:articleId: delete only if YOU own it
const deleteArticle = (req, res, next) => {
  const { articleId } = req.params; // the :articleId part of the URL

  Article.findById(articleId)
    .select("+owner") // owner is hidden, so ask for it to check who owns it
    .orFail() // no article found → "DocumentNotFoundError" goes to .catch
    .then((article) => {
      // owner is an ObjectId and req.user._id is a string, so turn both into strings to compare
      if (article.owner.toString() !== req.user._id) {
        return next(
          new ForbiddenError("You can't delete someone else's article")
        );
      }
      // deleteOne() removes this document. We wait for it, then send the deleted article back.
      return article.deleteOne().then(() => res.status(200).send(article));
    })
    .catch((err) => {
      // "CastError" = the id isn't a valid MongoDB id format
      if (err.name === "CastError") {
        return next(new BadRequestError("Invalid article ID"));
      }
      if (err.name === "DocumentNotFoundError") {
        return next(new NotFoundError("Article not found"));
      }
      return next(err);
    });
};

module.exports = { getArticles, createArticle, deleteArticle };
