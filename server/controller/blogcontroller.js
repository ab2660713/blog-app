const Blog=require("../models/blogModel")
const getbolgos=async (reg,res)=>{
   const blogs= await Blog.find()
   res.status(200)
   res.json(blogs)
}
const createBlogs=async (req,res)=>{
    try {
        const { title, description, author, isPublished } = req.body

        // Validation
        if (!title || !description || !author || isPublished === undefined) {
            return res.status(400).json({
                msg: "Please fill all details"
            })
        }

        // Create new blog
        const newBlog = await Blog.create({ title, description, author, isPublished })
        res.status(201).json(newBlog)

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
const getbolgo = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)

        if (!blog) {
            return res.status(404).json({ msg: "Blog not found" })
        }

        res.status(200).json(blog)

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

const updatebolgo = async (req, res) => {
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true } // new:true => return updated doc
        )

        if (!updatedBlog) {
            return res.status(404).json({ msg: "Blog not found" })
        }

        res.status(200).json(updatedBlog)

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

const deleteblog=async(req,res)=>{
    await Blog.findByIdAndDelete(req.params.id)
    res.status(200).json({
        id:req.params.id,
        msg:"Blog Deleted"
    })
}
module.exports={getbolgos,createBlogs,getbolgo,updatebolgo,deleteblog}