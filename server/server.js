const express=require('express')
const connctdb = require('./config/dbconfig')
require('dotenv').config()

const app=express()
const PORT=process.env.PORT
//DB connection
connctdb()
//Body parser
app.use(express.json())
app.use(express.urlencoded())
app.get("/",(req,res)=>{
    res.json({
        mgs:"Welcome to bklog app"
    })
})
app.use("/api/blog",require("./router/bolgroutes"))
app.listen(PORT,()=>{
    console.log(`Server is runnign at port:${PORT}`)
})
