import Cart from "../models/card.model.js";

// ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        message: "userId and productId are required"
      });
    }

    const qty = quantity || 1;

    let cart = await Cart.findOne({ userId });

    // create new cart
    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [{ productId, quantity: qty }]
      });

      return res.status(201).json({
        message: "Cart created & product added",
        data: cart
      });
    }

    //  check product exists
    let itemFound = false;

    cart.items.forEach(item => {
      if (item.productId.toString() === productId) {
        item.quantity += qty;
        itemFound = true;
      }
    });

    // add new product
    if (!itemFound) {
      cart.items.push({ productId, quantity: qty });
    }

    await cart.save();

    return res.status(200).json({
      message: "Product added to cart",
      data: cart
    });

  } catch (error) {
    console.log("AddToCart Error:", error);
    return res.status(500).json({
      message: "Error adding to cart"
    });
  }
};

export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required"
      });
    }

    const cart = await Cart.findOne({ userId })
      .populate("items.productId");

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    return res.status(200).json({
      message: "Cart fetched successfully",
      data: cart
    });

  } catch (error) {
    console.log("GetCart Error:", error);
    return res.status(500).json({
      message: "Error fetching cart"
    });
  }
};
export const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        message: "userId and productId are required"
      });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();

    return res.status(200).json({
      message: "Product removed from cart",
      data: cart
    });

  } catch (error) {
    console.log("RemoveCart Error:", error);
    return res.status(500).json({
      message: "Error removing product"
    });
  }
};

export const updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity == null) {
      return res.status(400).json({
        message: "userId, productId and quantity are required"
      });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    const item = cart.items.find(
      i => i.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart"
      });
    }

    item.quantity = quantity;

    await cart.save();

    return res.status(200).json({
      message: "Quantity updated",
      data: cart
    });

  } catch (error) {
    console.log("UpdateCart Error:", error);
    return res.status(500).json({
      message: "Error updating quantity"
    });
  }
 
};