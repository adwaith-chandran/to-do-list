const express=require('express')
const dotenv=require('dotenv').config()
const mongoose=require('mongoose')
const todoroute=require('./routes/todoitems')
const app=express()
app.use(express.json())
app.use('/',todoroute)

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("database connected"))
.catch(err=>console.log(err))


app.listen(process.env.PORT,()=>{
    console.log("server runninggggg");
})