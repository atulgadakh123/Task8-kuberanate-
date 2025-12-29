const router = require("express").Router();
const { createUser, getUsers } = require("../controller/UserController");


router.post("/post", createUser);
router.get("/get", getUsers);

module.exports = router;
