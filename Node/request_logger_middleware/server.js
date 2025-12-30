const express = require("express");
const requestLogger = require("./logger");

const app = express();
app.use(requestLogger);

app.get("/",(req,res) => {
    res.send("home page");
});

app.get("/login",(req,res) => {
    res.send("login page");
});

app.listen(5000,() => {
    console.log("server is running");
})