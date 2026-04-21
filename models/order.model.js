import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true 
  },
  totalAmount: Number,
    status: {
        type: String,
        enum: ["pending", "completed"]
    },

    createdAt: {
        type: Date,
        default: Date.now //  correct
    },

    expiresAt: {
        type: Date,
        index: { expires: 3600 } //  TTL INDEX (auto delete after 1 hour)
    }
    // ADD THIS INDEX
});
orderSchema.index({ status: 1 });

export default mongoose.model("Order", orderSchema);