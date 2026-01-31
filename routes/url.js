const express=require("express");
const { handleGenerateShortUrl, handleGetShortUrl,handleGetAnalytics} = require("../controllers/url");

const router=express.Router();

router.post("/",handleGenerateShortUrl);
router.get("/:shortID",handleGetShortUrl);
router.get("/analytics/:shortId",handleGetAnalytics);

module.exports=router;