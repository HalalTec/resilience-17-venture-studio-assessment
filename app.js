// app.js
const express = require("express");
const bodyParser = require("body-parser");
const reqlineRoutes = require("./src/routes/reqlineRoutes");

const app = express();
app.use(bodyParser.json());

app.use("/", reqlineRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
