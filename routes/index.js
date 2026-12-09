// routes/index.js

const router = require("express").Router();
const userRouter = require("./users");
const articleRouter = require("./articles");
const auth = require("../middlewares/auth");
const { createUser, login } = require("../controllers/users");
const {
  validateUserSignup,
  validateUserSignin,
} = require("../middlewares/validation");
const NotFoundError = require("../middlewares/errors/NotFoundError");

// ---- PUBLIC routes (no token needed) ----
router.post("/signup", validateUserSignup, createUser);
router.post("/signin", validateUserSignin, login);

router.use(auth);

// ---- PROTECTED routes ----
router.use("/users", userRouter);
router.use("/articles", articleRouter);

// ---- 404: nothing above matched ----
router.use((req, res, next) => {
  next(new NotFoundError("Requested resource not found"));
});

module.exports = router;
