const express = require("express")
const User = require("../models/User");
const router = express.Router();

//select * from user
//get
router.get("/",async(req,res)=>{
    try{
        const alluser = await User.find();
        res.json(alluser);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});


//select * from users where _id=2345ds
//get by id
router.get("/",async(req,res)=>{
    try{
        const id = req.params.id;
        const oneuser = await User.findById(id);
        res.json(oneuser);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//insert user
router.post("/",async(req,res)=>{
    try{
        const newuser = new User({
            username:req.body.username,
            password:req.body.password,
            email:req.body.email,
            mobileno:req.body.mobileno
        })
        const result = await newuser.save();
        res.json(result);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//update user
router.put("/:id",async(req,res)=>{
    try{
        const updateduser = await User.findByIdAndUpdate(
            req.params.id,
            {
                username:req.body.username,
                password:req.body.password,
                email:req.body.email,
                mobileno:req.body.mobileno
            }
        )
        res.json(updateduser);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//delete user
router.delete("/:id",async(req,res)=>{
    try{
        await User.findByIdAndDelete(req.params.id);
        req.json({message:"User Deleted Successfully!!!"});
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        const user = await User.findOne({
            email: email.trim()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                mobileno: user.mobileno
            }
        });

    } catch (error) {
        console.log("LOGIN ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports=router;