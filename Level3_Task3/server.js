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

    if(phone.length !== 10 || isNaN(phone)){

        return res.send(
            "Phone number must contain exactly 10 digits"
        );

    }

    if(
        !portfolio.includes("http")
    ){

        return res.send(
            "Please enter a valid portfolio link"
        );

    }


    const newApplication = {

        name,
        email,
        phone,
        college,
        domain,
        skills,
        experience,
        portfolio,
        resume

    };

    applications.push(newApplication);

    console.log("\nNew Internship Application Submitted\n");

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