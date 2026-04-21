// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       index: true, //  for search
//     },

//     category: {
//       type: String,
//       required: true,
//       index: true, //filter
//     },

//     brand: {
//       type: String,
//       index: true,
//     },

//     price: {
//       type: Number,
//       required: true,
//       index: true, //  range queries
//     },

//     rating: {
//       type: Number,
//       default: 0,
//     },

//     inStock: {
//       type: Boolean,
//       default: true,
//       index: true,
//     },
//   },
//   { timestamps: true }
// );

// //  Compound Index (VERY IMPORTANT for e-commerce)
// productSchema.index({ category: 1, price: 1 });

// export default mongoose.model("Product", productSchema); 

import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name:{
    type:String
  },
  description: {
    type:String
  },
  price: {
    type:Number,
  },
  category: {
    type:String
  },
  stock: {
    type:Number,
  },
  tags: [String],

  createdAt: {
    type: Date,
    default: Date.now
  }
});

//  TEXT INDEX (Search)
productSchema.index({
  name: "text",
  description: "text"
});

//  COMPOUND INDEX (filter + sort)
productSchema.index({ category: 1, price: -1 });

 // text index
productSchema.index({
  name: "text",
});
//  SPARSE INDEX
productSchema.index({ tags: 1 }, { sparse: true });

const Product = mongoose.model("Product",productSchema)

export default Product