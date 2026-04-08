require("dotenv").config();
const express=require("express");
const {connectToMongoDB}=require("./connection");
const URL=require("./models/url");
const cookieParser=require("cookie-parser");
const {restrictToLoggedinUserOnly,checkAuth}=require("./middleware/auth");

const urlRoute=require("./routes/url");
const staticRoute=require("./routes/staticRouter");
const userRoute=require("./routes/user");

const PORT = Number(process.env.PORT) || 8005 ;
const app=express();
const path=require("path");
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

connectToMongoDB(process.env.MONGO_URL).then(()=>console.log("MongoDB connected...")).catch((err) => {
    console.error("MongoDB connection failed", err);
  });;
app.use(express.json());
app.use(express.urlencoded({extended:false }));
app.use(cookieParser());

app.use("/url",restrictToLoggedinUserOnly,urlRoute);

app.use("/user",userRoute);
app.use("/",checkAuth,staticRoute);



app.listen(PORT,()=>console.log(`Server started at ${PORT}`));