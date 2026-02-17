const path = require("path");

require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
const app = require("./app");
const connectDb = require("./config/db");

const port = process.env.PORT || 4000;

const start = async () => {
  await connectDb();
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on port ${port}`);
  });
};

start();
