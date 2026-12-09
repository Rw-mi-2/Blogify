const mongoose = require("mongoose");
const { error } = require("node:console");
const { createHmac , randomBytes } = require('node:crypto');
const {createTokenForUser , validateToken} = require("../services/authentication")

const userSchema = mongoose.Schema({
    fullName:  {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },

    salt: {
        type: String,
    },
    password: {
        type: String,
        required: true,
    },
    profilePhotoURL: {
        type: String,
        default: "/images/no_pf.jpg"
    },

    role: {
        type: String,
        enum: [ "USER" , "ADMIN" ] ,
        default: "USER" 
    }
} , {
    timestamps : true
})


//  this following thing is for password crypting
userSchema.pre("save" , function (next) {
    const user = this
    
    if(!user.isModified("password"))
        return

    const salt = randomBytes(16).toString()    // secret key ,  unique for each user
    const hashPass = createHmac("sha256" , salt)   // sha256 is a crypting algorithm which uses our salt as well
                                .update(user.password)
                                .digest("hex")     // give me in a hexadecimal format , a 16 letter key

    this.salt = salt
    this.password = hashPass
    
    next()
})


userSchema.static("matchPasswordAndGenerateToken", async function(email, password) {
  console.log("Checking user:", email);
  const user = await this.findOne({ email });

  if (!user) {
    console.log("User not found");
    throw new Error("User Not Found");
  }

  const salt = user.salt;
  const hashedpassword = createHmac("sha256", salt)
                            .update(password)
                            .digest("hex");

  if (hashedpassword === user.password) {
    console.log("Password matched");
    const token = createTokenForUser(user);
    return token;
  } else {
    console.log("Password mismatch");
    throw new Error("Incorrect password");
  }
});



const User = mongoose.model("user" , userSchema)

module.exports = User