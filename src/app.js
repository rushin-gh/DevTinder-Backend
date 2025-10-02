const express = require("express");
const { serverPort } = require("./Data/constant.js");

const app = express();

app.use("/node/js", (req, res) => {
  res.send("Route - Node/Js");
});

app.use("/node", (req, res) => {
  res.send("Hello Node!");
});

app.use("/test", (req, res) => {
  res.send("Hello Test!");
});

app.use("/", (req, res) => {
  res.send("Server is up!");
});

app.listen(serverPort, () => {
  console.log("Server is listening on ", serverPort);
});
