require("dotenv").config()
const express = require("express")
const path = require("path")
const app = express()
const mongoose = require("mongoose")
const cookieParser = require("cookie-parser")
const Blog = require("./models/blog")
const User = require("./models/user")

const PORT = process.env.PORT

const userRoute = require("./routes/user")
const blogRoute = require("./routes/blog")

const { checkForAuthenticationCookie } = require("./middlewares/authentication")

app.set("view engine" , "ejs")
app.set("views" , path.resolve("./views"))

app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(checkForAuthenticationCookie("token"))
app.use((req, res, next) => {
  res.locals.user = req.user; 
  next();
})
app.use(express.static(path.resolve("./public")))

app.use("/user" , userRoute)
app.use("/blog" , blogRoute)

app.get("/" , async (req , res)=>{
    const allBlogs = await Blog.find({})
    res.render("home" , {
      blogs : allBlogs
    })

})

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.listen(PORT , ()=>{
    console.log(`Server started at Port: ${PORT}`)
})
