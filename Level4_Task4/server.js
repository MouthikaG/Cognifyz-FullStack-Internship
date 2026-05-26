const express=require("express");
const bodyParser=require("body-parser");

const app=express();

const PORT=3000;

let applications=[];

app.use(
bodyParser.urlencoded({
extended:true
})
);

app.set(
"view engine",
"ejs"
);

app.use(
express.json()
);


// Task 4 form page

app.get("/",(req,res)=>{

res.render("index");

});



// Submit form

app.post("/submit",(req,res)=>{

applications.push(req.body);

res.render(
"result",
req.body
);

});



// Task 5 API

app.get("/api/applications",(req,res)=>{

res.json(applications);

});



// Company page

app.get("/company",(req,res)=>{

res.render(
"companyPortal"
);

});


app.listen(PORT,()=>{

console.log(
`Running on http://localhost:${PORT}`
);

});