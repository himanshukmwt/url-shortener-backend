const User=require("../models/user");
const {setUser} =require("../service/auth");
const bcrypt = require('bcryptjs')

async function handleUserSignup(req,res){
    const {name, email,password}= req.body;
    const existing = await User.findOne({ email })
    if (existing) return res.render("signup",
         { error: "Email already registered" })
    const hashedPassword = await bcrypt.hash(password, 10)
    await User.create({
        name,
        email,
        password:hashedPassword,
    });
    // return res.render('home');
     return res.redirect('/login');
};

async function handleUserLogin(req,res){
    
    const { email,password}= req.body;
    const user =await User.findOne({email});
    if(!user){
        return res.render("login",{
            error : "Invalid email or password",
        });
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.render("login",
         { error: "Invalid credentials" })

    const token=setUser(user);
    res.cookie("uid", token, {
  httpOnly: true,
  maxAge: 24 * 60 * 60 * 1000  
})
    return res.redirect('/');
};

module.exports={
    handleUserSignup,
    handleUserLogin,
}