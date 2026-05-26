const express = require("express");

const bodyParser = require("body-parser");

const app = express();

const PORT = 3000;

let applications = [];

app.use(bodyParser.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.get("/", (req, res) => {

    res.render("index");

});

app.post("/submit", (req, res) => {

    console.log(req.body);

    const {
        name,
        email,
        phone,
        college,
        domain,
        skills,
        experience,
        portfolio,
        resume
    } = req.body;


    if(
        !name ||
        !email ||
        !phone ||
        !college ||
        !domain ||
        !skills ||
        !experience ||
        !portfolio ||
        !resume
    ){

        return res.send(
            "All fields are required"
        );

    }

    if(phone.length !== 10){

        return res.send(
            "Phone number must contain exactly 10 digits"
        );

    }

    applications.push({

        name,
        email,
        phone,
        college,
        domain,
        skills,
        experience,
        portfolio,
        resume

    });

    console.log(applications);

    res.render("result", {

        name,
        email,
        phone,
        college,
        domain,
        skills,
        experience,
        portfolio,
        resume

    });

});

app.listen(PORT, () => {

    console.log(
        `Server is running on http://localhost:${PORT}`
    );

});