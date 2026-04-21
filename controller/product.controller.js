// import Product from "../models/product.model.js";

// // CREATE PRODUCT
// export const createProduct = async (req, res) => {
//   try {
//     const {name,category,brand,price,rating,inStock} = req.body
//     console.log(req.body)
    
//     const product = await Product.create({
//         name,
//         category,
//         brand,
//         price,
//         rating,
//         inStock
//     });
//     res.status(201).json({message:"Product created",product});
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // GET PRODUCTS (with filtering)
// // export const getProducts = async (req, res) => {
// //   try {
// //     const { category, price, inStock } = req.query;

// //     let filter = {};

// //     if (category) filter.category = category;
// //     if (inStock) filter.inStock = inStock === "true";
// //     if (price) filter.price = { $lte: Number(price) };

// //     const products = await Product.find(filter)
// //       .sort({ price: 1 }) // sorting uses index if available
// //       .explain("executionStats"); // remove in production

// //     res.json(products);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // };

// export const getProducts = async (req, res) => {
//   try {
//     const { category, price, inStock } = req.query;

//     let filter = {};

//     if (category) filter.category = category;
//     if (inStock) filter.inStock = inStock === "true";
//     if (price) filter.price = { $lte: Number(price) };

//     const products = await Product.find(filter).sort({ price: 1 });

//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // SEARCH PRODUCT (TEXT INDEX USE CASE)
// export const searchProducts = async (req, res) => {
//   try {
//     const { q } = req.query;

//     const results = await Product.find({
//       $text: { $search: q },
//     });

//     res.json(results);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


import Product from "../models/product.model.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      data: product
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET PRODUCTS (FILTER + SORT + PAGINATION)
export const getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, page = 1, limit = 10 } = req.query;

    let filter = {};

    if (category) filter.category = category; //If category exists → add it to filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(filter)
      .sort({ price: -1 }) // uses compound index
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      success: true,
      count: products.length,
      data: products
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// TEXT SEARCH
export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;

    const results = await Product.find({
      $text: { $search: q }
    });

    res.json({
      success: true,
      data: results
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};