require("dotenv").config();
const app = require("./App");
const connectDB = require("./config/Db");

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

module.exports=app
