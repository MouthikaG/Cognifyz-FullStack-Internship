const express=require("express");

const app=express();

const PORT=3000;

app.set(
"view engine",
"ejs"
);



// Dashboard page

app.get(
"/",
(req,res)=>{

res.render(
"dashboard"
);

}
);




// API endpoint

app.get(
"/api/applications",
(req,res)=>{

const applications=[

{

name:"Mouthika",
domain:"Frontend Development",
college:"XYZ College",
status:"Shortlisted"

},

{

name:"Alex",
domain:"AI / ML",
college:"ABC College",
status:"Pending"

},

{

name:"Sophia",
domain:"Web Development",
college:"Tech University",
status:"Selected"

},

{

name:"John",
domain:"Data Science",
college:"Engineering College",
status:"Under Review"

}

];



res.json(
applications
);

}
);




// Applications page

app.get(
"/applications",
(req,res)=>{

res.render(
"companyPortal"
);

}
);




app.listen(
PORT,
()=>{

console.log(

`Server running at http://localhost:${PORT}`

);

});