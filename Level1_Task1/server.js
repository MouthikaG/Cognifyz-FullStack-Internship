const express = require("express");
const bodyParser = require("body-parser");

const app = express();

const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.get("/", (req, res) => {

    res.render("index");

});

app.post("/submit", (req, res) => {

    const name = req.body.name;

    const email = req.body.email;

    const college = req.body.college;

    const domain = req.body.domain;

    res.render("result", {
        name,
        email,
        college,
        domain
    });

});

app.listen(PORT, () => {

    console.log(`Server is running on http://localhost:${PORT}`);

});