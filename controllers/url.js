const {nanoid}=require("nanoid");
const URL=require('../models/url');

async function handleGenerateShortUrl(req,res){
    const body=req.body;
    if(!body.url)return res.status(400).json({error : 'url not found'})
        const shortID=nanoid(8);
        await URL.create({
            shortId:shortID,
            redirectUrl:body.url,
            visitHistory:[],
            createdBy:req.user._id,  
        });
       // return res.json({id:shortID});
       return res.render('home',{id:shortID});
};
async function handleGetShortUrl(req,res){
    const shortId=req.params.shortID;
    const entry= await URL.findOneAndUpdate({
        shortId,
    },
    {
        $push : {
            visitHistory : {
                timestamps : Date.now(),
            }
        }
    }
);
if (!entry) return res.status(404).json({ error: "URL not found" })
  res.redirect(entry.redirectUrl);
};

async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
    const result=await URL.findOne({shortId});
    return res.json({totalClicks : result.visitHistory.length});
};



module.exports={
    handleGenerateShortUrl,
    handleGetShortUrl,
    handleGetAnalytics,
}