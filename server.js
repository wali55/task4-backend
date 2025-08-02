const express = require('express');
require('dotenv').config();
const cors = require('cors');
const authRouter = require("./routes/auth.js");
const usersRouter = require("./routes/users.js");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});