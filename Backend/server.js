import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB Connected");
  })
  .catch((err) => {
    console.log("DB Error:", err.message);
  });


const categorySchema = mongoose.Schema({
  categoryname: {
    type: String,
    required: true,
  },
  img: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const Category = mongoose.model("Category", categorySchema);

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
      required: true,
      unique: true,
    },
    stock: {
      required: true,
      type: Number,
    },
    price: {
      type: Number,
      required: true,
      unique: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
  },
  { timestamp: true },
);

const Product = mongoose.model("Product", productSchema);

app.get("/allcat", async (req, res) => {
  const categories = await Category.find();
  res.status(200).json({
    msg: "All Categories",
    categories,
  });
});

app.post("/addproduct", async (req, res) => {
  const productdata = await Product.create(req.body);
  console.log(productdata);
});

app.get("/getproducts",async(req,res)=>{
  const allproducts=await Product.find().populate("category");
  res.json({
    msg:"All Products",
    allproducts
  })
})



app.listen(process.env.PORT, () => {
  console.log("Server Running");
});
