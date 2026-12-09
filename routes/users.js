// routes/users.js

const router = require("express").Router(); // a mini Express app just for user routes
const { getCurrentUser } = require("../controllers/users");

// The full URL is /users/me, because index.js mounts this file at "/users"

router.get("/me", getCurrentUser);

module.exports = router;
