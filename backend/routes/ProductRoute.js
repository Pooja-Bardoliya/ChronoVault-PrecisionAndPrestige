const express = require("express")
const Product = require("../models/Product")
const router = express.Router();

//select * from product
//get
router.get("/",async (req,res) => {
    try {
        const allproduct = await Product.find();
        res.json(allproduct);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
});

//select * from product where _id=2345sd
//findById
router.get("/:id",async (req,res) => {
    try {
        const id = req.params.id;
        const oneproduct = await Product.findById(id);
        res.json(oneproduct);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
});

//insert product
//save
router.post("/", async (req, res) => {
    try {
        const newproduct = new Product({
            product_name: req.body.product_name,
            category: req.body.category,
            gender: req.body.gender,
            brand: req.body.brand,
            price: req.body.price,
            discount: req.body.discount,
            stock: req.body.stock,
            movement: req.body.movement,
            descrip: req.body.descrip,
            pic: req.body.pic,
            bestseller: req.body.bestseller,
            water_resist: req.body.water_resist,
            dial_color: req.body.dial_color,
            strap_material: req.body.strap_material,
            strap_color: req.body.strap_color,
            case_size: req.body.case_size
        });

        const result = await newproduct.save();

        res.status(201).json(result);

    } catch (error) {
        console.error("PRODUCT INSERT ERROR:", error);
        res.status(500).json({
            message: error.message
        });
    }
});

//update product
//findByIdAndUpdate
router.put("/:id", async (req, res) => {
    try {
        const updateproduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                product_name: req.body.product_name,
                category: req.body.category,
                gender: req.body.gender,
                brand: req.body.brand,
                price: req.body.price,
                discount: req.body.discount,
                stock: req.body.stock,
                movement: req.body.movement,
                descrip: req.body.descrip,
                pic: req.body.pic,
                bestseller: req.body.bestseller,
                water_resist: req.body.water_resist,
                dial_color: req.body.dial_color,
                strap_material: req.body.strap_material,
                strap_color: req.body.strap_color,
                case_size: req.body.case_size
            },
            { new: true }
        );

        res.json(updateproduct);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//delete product
//findBuIsAndDelete
router.delete("/:id", async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message: "Product deleted successfully!!!"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;
