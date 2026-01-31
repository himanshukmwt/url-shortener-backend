require("dotenv").config();
const express=require("express");
const {connectToMongoDB}=require("./connection");

const urlRoute=require("./routes/url");

const PORT = Number(process.env.PORT) || 8005 ;
const app=express();

connectToMongoDB(process.env.MONGO_URL).then(()=>console.log("MongoDB connected...")).catch((err) => {
    console.error("MongoDB connection failed", err);
  });;
app.use(express.json());
app.use("/url",urlRoute);

app.listen(PORT,()=>console.log(`Server started at ${PORT}`));