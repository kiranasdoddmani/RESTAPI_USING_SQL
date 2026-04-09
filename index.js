const { faker } = require('@faker-js/faker');
const mysql =require('mysql2');
const express=require("express");
const app=express();
const port=8080;
const path=require("path");

const methodOverride=require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const connection =  mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'sql_crud',
  password:'AnuKirana@2829'
});



let getRandomUser=()=> {
  return [
     faker.string.uuid(),
    faker.internet.username(),
     faker.internet.email(),
     faker.internet.password(),
  ];
}
let data=[];
for(let i=0;i<100;i++){
 data.push(getRandomUser());
}

// // INSER INTO TABLES
// let q="INSERT INTO users (id,unsername,email,password) VALUES ?";
// let user=[["123c","Charana s d","charanasdoddmani@gmail.com","@8550"],
// ["123d","Varun s d","varunasdoddmani@gmail.com","@8867"]
// ];


app.get("/",(req,res)=>{
let q=`select count(*) from Users`;
try{
connection.query(q,(err,result)=>{
     if(err) throw err;
     let count=result[0]["count(*)"];
      res.render("home.ejs",{count});
});
}catch (err){
console.log(err);
res.send("Some Error in DBMS");
}
});


// Show Users
app.get("/users",(req,res)=>{
let q=`select * from users`;
try{
connection.query(q,(err,users)=>{
     if(err) throw err;
    // console.log(result);
    // res.send(result);
    res.render("showusers.ejs",{users});
});
}catch (err){
console.log(err);
res.send("Some Error in DBMS");
}
});

// Edit Route

app.get("/user/:id/edit",(req,res)=>{
    let{id}=req.params;
    let q=`SELECT * FROM users WHERE id='${id}'`;

    try{
connection.query(q,(err,result)=>{
     if(err) throw err;
     let user=result[0];
console.log(result);
res.render("edit.ejs",{user});
});
}catch (err){
console.log(err);
res.send("Some Error in DBMS");
}
});


// UPDATE ROUTE
app.patch("/user/:id",(req,res)=>{
 let{id}=req.params;
    let q=`SELECT * FROM users WHERE id='${id}'`;
    console.log(req.body);
    let{password:formpass,username:newusername}=req.body;
    try{
connection.query(q,(err,result)=>{
     if(err) throw err;
     let user=result[0];
if(formpass!=user.password){
    res.send("Wrong Password");
}else{
    let q2=`UPDATE users SETunsername='${newusername}' WHERE id='${id}'`;
    connection.query(q2,(err,result)=>{
        if(err) throw err;
        res.redirect("/users");
    });
}
});
}catch (err){
console.log(err);
res.send("Some Error in DBMS");
}
});


app.listen(port,()=>{
console.log("port is listening 8080");
});

//  connection.end();

