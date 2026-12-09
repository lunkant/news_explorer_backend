// middlewares/validation.js

const { celebrate, Joi } = require("celebrate");
const validator = require("validator");

// POST /signup: name, email and password are all required
module.exports.validateUserSignup = celebrate({
  // "body" = check req.body (other options: params, headers, query)
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30), // chain the rules left to right
    email: Joi.string().required().email(), // .email() = must look like an email
    password: Joi.string().required(),
  }),
});

// POST /signin: only email and password
module.exports.validateUserSignin = celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    password: Joi.string().required(),
  }),
});
const validateURL = (value, helpers) => {
  if (validator.isURL(value)) {
    return value; // returning the value = "it passed"
  }
  return helpers.error("string.uri"); // "string.uri" = Joi's built-in "not a valid URL" message
};

// POST /articles: all 7 fields are required
module.exports.validateArticleBody = celebrate({
  body: Joi.object().keys({
    keyword: Joi.string().required(),
    title: Joi.string().required(),
    text: Joi.string().required(),
    date: Joi.string().required(),
    source: Joi.string().required(),
    link: Joi.string().required().custom(validateURL), // .custom(fn) = run our own rule
    image: Joi.string().required().custom(validateURL), // .custom(fn) = run our own rule
  }),
});

// DELETE /articles/:articleId: the id must look like a MongoDB id
// "params" = check req.params (the :articleId part of the URL)
module.exports.validateArticleId = celebrate({
  params: Joi.object().keys({
    articleId: Joi.string().required().length(24).hex(), // MongoDB ids are exactly 24 hex characters (0-9, a-f)
  }),
});
