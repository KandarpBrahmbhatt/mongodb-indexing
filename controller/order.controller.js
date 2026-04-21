import Order from "../models/order.model.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { userId, totalAmount, status } = req.body;

    if (!userId || !totalAmount) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const order = await Order.create({
      userId,
      totalAmount,
      status: status || "pending",
      expiresAt: new Date(Date.now() + 3600000)
    });

    res.status(201).json({
      success: true,
      data: order
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  ADD THIS (FOR INDEX TESTING)
export const getOrders = async (req, res) => {
  try {
    const { status } = req.query;

    const orders = await Order.find({ status });

    res.json({
      success: true,
      data: orders
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};