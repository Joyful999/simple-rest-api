const express = require("express");
const app = express();
const usersRoute = require("./routes/users");
const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

// serve frontend
app.use(express.static("public"));

app.use("/api/users", usersRoute);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
