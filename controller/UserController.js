const User = require("../model/User");
const redisClient = require("../config/Redis")

// CREATE USER
exports.createUser = async (req, res) => {
  const user = await User.create(req.body);

  
  await redisClient.del("users");

  res.json(user);
};

// GET USERS (WITH REDIS CACHE)
exports.getUsers = async (req, res) => {

  
  const cachedUsers = await redisClient.get("users");

  if (cachedUsers) {
    return res.json({
      source: "redis",
      data: JSON.parse(cachedUsers)
    });
  }

  
  const users = await User.find();

  await redisClient.set(
    "users",
    JSON.stringify(users),
    { EX: 60 } // 60 seconds cache
  );

  res.json({
    source: "database",
    data: users
  });
};
