const express=require("express");
const app=express();

app.get("/",(req,res)=>{
    res.send("Application is running")
})

module.exports=app;