const router = require("express").Router();
const NotFoundError = require("../middlewares/errors/NotFoundError");

// Any URL that no route above matched ends up here and becomes a 404 error
router.use((req, res, next) => {
  next(new NotFoundError("Requested resource not found"));
});

module.exports = router;
