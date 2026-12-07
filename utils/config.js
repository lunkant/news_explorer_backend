const { NODE_ENV, JWT_SECRET, MONGO_URL, PORT = 3000 } = process.env;

const jwtSecret = NODE_ENV === "production" ? JWT_SECRET : "C8 Corvette";

const mongoUrl =
  NODE_ENV === "production"
    ? MONGO_URL
    : "mongodb://127.0.0.1:27017/news_explorer_db";

module.exports = { PORT, jwtSecret, mongoUrl };
