const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart"); // Adjust path if needed

// 1. Get user's cart (Populates product details)
router.get("/:userId", async (req, res) => {
  try {
    const cartItems = await Cart.find({ user: req.params.userId }).populate("product");

    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cart", error: error.message });
  }
});

// 2. Add product to cart (or update quantity if it already exists)
router.post("/add", async (req, res) => {
  try {
    const { user, product, quantity } = req.body;

    if (!user || !product) {
      return res.status(400).json({ message: "User ID and Product ID are required" });
    }

    const itemQty = quantity && quantity > 0 ? Number(quantity) : 1;

    // Check if item already exists in user's cart
    let existingItem = await Cart.findOne({ user, product });

    if (existingItem) {
      // Increment quantity
      existingItem.quantity += itemQty;
      await existingItem.save();
      return res.status(200).json({ message: "Cart item updated", cart: existingItem });
    } else {
      // Create new cart entry
      const newCartItem = new Cart({
        user,
        product,
        quantity: itemQty,
      });
      await newCartItem.save();
      return res.status(201).json({ message: "Added to cart successfully", cart: newCartItem });
    }
  } catch (error) {
    res.status(500).json({ message: "Error adding to cart", error: error.message });
  }
});

// 3. Update item quantity directly
router.put("/update/:cartId", async (req, res) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const updatedCart = await Cart.findByIdAndUpdate(
      req.params.cartId,
      { quantity },
      { new: true }
    ).populate("product");

    if (!updatedCart) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.status(200).json({ message: "Quantity updated", cart: updatedCart });
  } catch (error) {
    res.status(500).json({ message: "Error updating cart", error: error.message });
  }
});

// 4. Delete single item from cart
router.delete("/remove/:cartId", async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.cartId);

    if (!deletedItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.status(200).json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting item", error: error.message });
  }
});

// 5. Clear entire cart for a user (e.g. after successful checkout)
router.delete("/clear/:userId", async (req, res) => {
  try {
    await Cart.deleteMany({ user: req.params.userId });
    res.status(200).json({ message: "Cart cleared successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error clearing cart", error: error.message });
  }
});

module.exports = router;