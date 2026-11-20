const express = require("express")
const Category = require("../models/Category");
const router = express.Router()

//select * from category
//get
router.get("/",async(req,res)=>{
    try{
        const allcategory = await Category.find();
        res.json(allcategory);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//select * from category where _id=2345sd
//get by id
router.get("/:id",async(req,res)=>{
    try{
        const id = req.params.id;
        const onecategory = await Category.findById(id);
        res.json(onecategory);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//insert category
//save
router.post("/",async(req,res)=>{
    try{
        const newcategory = new Category({
            category_name:req.body.category_name,
            category_pic:req.body.category_pic
        })
        const result = await newcategory.save();
        res.json(result);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//update category
//findByIdAndUpdate()
router.put("/:id",async(req,res)=>{
    try{
        const updatecategory = await Category.findByIdAndUpdate(
            req.params.id,
            {
                category_name:req.body.category_name,
                category_pic:req.body.category_pic
            }
        )
        res.json(updatecategory);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

//delete category
//findByIdAndDelete
router.delete("/:id",async (req,res) => {
    try {
        await Category.findByIdAndDelete(req.params.id);
        res.json({message:"Category Deleted Successfully!!!"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
});

module.exports = router;