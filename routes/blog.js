const express = require("express")
const Blog = require("../models/blog")
const multer = require("multer")
const path = require("path")
const { userInfo } = require("os")
const Comment = require("../models/comments")


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads`))
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`
    cb(null , fileName)
  }
})
const upload = multer({ storage: storage })

const router = express.Router()

router.get("/add-new" , (req , res)=>{
    return res.render("addBlog")
})


router.get("/:id" , async(req , res)=>{
    const blog = await Blog.findById(req.params.id).populate("createdBy");
    const comment = await Comment.find({ blogID : req.params.id}).populate("createdBy");
    return res.render("blog" , {
        blog : blog,
        comment : comment
    })
})


router.post("/" , upload.single("coverImage") , async(req , res)=>{    //upload.single("name_parameter_from_form_data")
    const {title , body} = req.body
    
    const blog = await Blog.create({
        title,
        body,
        createdBy: req.user._id,
        coverImageURL: `/uploads/${req.file.filename}`

    })
    return res.redirect(`/blog/${blog._id}`)
})




router.post("/comment/:BlogID" , async (req , res)=>{
    const comment = await Comment.create({
      content: req.body.content,
      blogID: req.params.BlogID,
      createdBy: req.user._id
    })
    return res.redirect(`/blog/${req.params.BlogID}`)
})
module.exports = router