// Configure environment variables before anything else loads.
const dotenv = require("dotenv");
dotenv.config({ path: "config/config.env" });

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is listening to port ${PORT}...`);
});
