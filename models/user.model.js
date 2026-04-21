import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    required: true,
    unique: true //  UNIQUE INDEX
  },

  age: Number,

  createdAt: {
    type: Date,
    default: Date.now,
    index: true // SINGLE FIELD INDEX
  }
});

// COMPOUND INDEX
userSchema.index({ name: 1, age: -1 });

export default mongoose.model("User", userSchema);