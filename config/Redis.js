const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL
});

redisClient.connect()
  .then(() => console.log("Redis connected"))
  .catch(err => console.log("Redis error", err));

module.exports = redisClient;
