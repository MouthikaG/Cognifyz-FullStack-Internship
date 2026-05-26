const express=require("express");
const mongoose=require("mongoose");
const session=require("express-session");

const Application=
require("./models/Application");

const app=express();

const PORT=3000;

mongoose.connect(

"mongodb://127.0.0.1:27017/internshipDB"

)

.then(()=>{

console.log(
"MongoDB Connected"
);

})

.catch(error=>{

console.log(error);

});

app.use(

express.urlencoded({

extended:true

})

);

app.use(
express.json()
);

app.use(

session({

secret:"internship",

resave:false,

saveUninitialized:false

})

);

app.set(
"view engine",
"ejs"
);

// ================= LOGIN =================

app.get(

"/",

(req,res)=>{

res.render(
"login"
);

});

app.post(

"/login",

(req,res)=>{

let username=
req.body.username;

let password=
req.body.password;

if(

username==="admin"

&&

password==="12345"

){

req.session.user=
true;

res.redirect(
"/dashboard"
);

}

else{

res.send(
"Invalid Login"
);

}

});

// ================= DASHBOARD =================

app.get(

"/dashboard",

async(req,res)=>{

try{

let total=

await Application.countDocuments();

let pending=total;

let selected=0;

let rejected=0;

res.render(

"dashboard",

{

total,
pending,
selected,
rejected

}

);

}

catch(error){

console.log(error);

res.send(
"Dashboard Error"
);

}

});

// ================= INTERNSHIP PAGE =================

app.get(

"/internship",

(req,res)=>{

res.render(
"internship"
);

});

// ================= APPLICANT =================

app.get(

"/applicant",

(req,res)=>{

res.render(
"applicantPortal"
);

});

app.post(

"/submit",

async(req,res)=>{

try{

await Application.create({

name:req.body.name,

email:req.body.email,

phone:req.body.phone,

college:req.body.college,

domain:req.body.domain,

skills:req.body.skills,

experience:req.body.experience

});

res.render(

"result",

req.body

);

}

catch(error){

console.log(error);

res.send(

"Error Saving Application"

);

}

});

// ================= COMPANY =================

app.get(

"/company",

(req,res)=>{

res.render(
"companyPortal"
);

});

// ================= API =================

app.get(

"/api/applications",

async(req,res)=>{

try{

let data=

await Application.find();

res.json(
data
);

}

catch(error){

console.log(error);

res.json([]);

}

});

app.listen(

PORT,

()=>{

console.log(

`Server running at http://localhost:${PORT}`

);

});
