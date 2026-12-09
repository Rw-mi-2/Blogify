const express = require("express")
const User = require("../models/user")
const router = express.Router()



router.get("/login" , (req,res)=>{
    res.render("login")
})

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log("POST /login called");

  try {
    const token = await User.matchPasswordAndGenerateToken(email, password);
    console.log("Login successful, sending token");
    return res.cookie("token", token).redirect("/");
  } catch (err) {
    console.error("Login error:", err.message);
    return res.render("login", {
      error: "Incorrect Password or Email",
    });
  }
});

router.get("/signin" , (req,res)=>{
    res.render("signin")
})

router.post("/signin", async (req, res) => {
  const { fullName, email, password } = req.body;
  console.log("POST /signin called");

  try {
    await User.create({ fullName, email, password });
    console.log("User created, redirecting");
    return res.redirect("/");
  } catch (err) {
    console.error("Sign-in error:", err.message);
    return res.render("signin", {
      error: "Failed to create account. Email might already be in use.",
    });
  }
});

router.get("/logout" , (req , res)=>{
    res.clearCookie("token").redirect("/")
})
module.exports = router