const express=require("express");
const { handleGenerateShortUrl, handleGetShortUrl,handleGetAnalytics} = require("../controllers/url");

const router=express.Router();

router.post("/",handleGenerateShortUrl);
router.get("/analytics/:shortId",handleGetAnalytics);
router.get("/:shortID",handleGetShortUrl);


module.exports=router;