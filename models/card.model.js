import mongoose from "mongoose";

// add to card funcanatilty mate.

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true 
  },

  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
      },
      quantity: {
        type: Number,
        default: 1
      }
    }
  ],

  updatedAt: {
    type: Date,
    default: Date.now
  }
});

//  one cart per user
cartSchema.index({ userId: 1 }, { unique: true }); // index

export default mongoose.model("Cart", cartSchema); 