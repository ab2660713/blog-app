const express=require('express')
const { getbolgos, createBlogs, getbolgo, updatebolgo, deleteblog } = require('../controller/blogcontroller')

const router=express.Router()
//get all bogs
router.get("/",getbolgos)
//crete blogs
router.post("/",createBlogs)
//dingle blog
router.get("/:id",getbolgo)
//updateblog
router.put("/:id",updatebolgo)
//deleted blog
router.delete("/:id",deleteblog)
module.exports=router