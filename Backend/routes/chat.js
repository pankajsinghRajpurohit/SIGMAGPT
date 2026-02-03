import express from "express";
import Thread from "../models/Thread.js";
import getGeminiAPIResponse from "../utils/GeminiAI.js";
const router = express.Router();
import authMiddleware from "../middleware.js";

router.post("/test", async(req,res)=>{
    try{
        const thred = new Thread({
          threadId :"9511580485" ,
          title:"pmr rajpurohit"
        })

        const response =await thred.save();
        res.send(response);
        console.log("test done")
    }catch(err){
        console.log("error in test routes",err)
        res.status(500).json({err:"fail to save in db"})
    }
})

router.get("/thread",authMiddleware,async(req,res)=>{
  const userId = req.userId;
    try{
        const threads = await Thread.find({userId}).sort({updatedAt: -1});
        //descending order of updatedAt ... most recent data on top
        res.json(threads);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:"Fialed to fetch threads"})
    }
});

router.delete("/thread/:threadId",authMiddleware, async (req, res) => {
  const { threadId } = req.params;

  try {
    const deletedThread = await Thread.findOneAndDelete({ threadId });

    if (!deletedThread) {
      return res
        .status(404)
        .json({ error: "Thread not found or already deleted" });
    }

    return res
      .status(200)
      .json({ success: "Thread deleted successfully" });

  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: "Failed to delete chat" });
  }
});


router.get("/thread/:threadId",authMiddleware, async (req, res) => {
  try {
    const { threadId } = req.params;

    const thread = await Thread.findOne({ threadId });

    if (!thread) {
      return res.status(404).json({
        error: "Thread not found",
      });
    }

    return res.json(thread.messages);

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: "Failed to fetch chat",
    });
  }
});






router.post("/chat",authMiddleware,async (req,res)=>{
     const { threadId , message}= req.body;
      const userId = req.userId;


     if(!threadId || !message){
        res.status(400).json({error :"missing required fields"});
     }

    try{
        let thread = await Thread.findOne({threadId , userId:req.userId});

        if(!thread){
            // create a new thread in db
            thread = new Thread({
              userId:req.userId,
              threadId,
                title : message,
                messages:[{role : "user" , content:message    }]
            })
        }else {
            thread.messages.push({role :"user" , content :message});
        }

        const assistantReply = await getGeminiAPIResponse(message);

        thread.messages.push({role : "assistant" , content:assistantReply});
        thread.updatedAt =new Date();

        await thread.save();
        res.json({reply :assistantReply})

    }catch(err){
      console.log(err)
      res.status(500).json({error :"spmething went wrong"});
    }
}
)



export default router;