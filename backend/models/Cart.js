const mongoose=require("mongoose");
const cartSchema=mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"products",
        required:true
    },
    quantity:{
        type:Number,
        required:true,
        min:1
    }
})
module.exports=mongoose.model("carts",cartSchema);  
       
   