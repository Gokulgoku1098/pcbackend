const express = require("express");
const router = express.Router();

const Order = require("../model/order");
const User = require("../model/user");

const auth = require("../middleware/authMiddleware");


// CREATE ORDER
router.post("/", auth, async (req, res) => {
  try {
    const { items, totalPrice, paymentMethod ,Address} = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Order items required" });
    }

    if (totalPrice === undefined || !paymentMethod) {
      return res.status(400).json({ error: "Missing order details" });
    }

    const newOrder = new Order({
      user: req.user.id,          
      items,
      totalPrice,
      paymentMethod,
      Address
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: savedOrder
    });

  } catch (err) {
    console.log(err)
    res.status(500).json({ error: err.message });
  }
});



// GET MY ORDERS
router.get("/my", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET ORDER BY ID
router.get("/:id", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email");

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    // prevent users from seeing others' orders
    if (order.user._id.toString() !== req.user.id) {
      return res.status(403).json({ error: "Access denied" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// UPDATE ORDER STATUS
router.put("/:id", auth, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// DELETE ORDER
router.delete("/:id", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({ error: "Access denied" });
    }

    await Order.findByIdAndDelete(req.params.id);

    // remove order from user
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { orders: req.params.id }
    });

    res.json({ message: "Order deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL ORDERS
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
