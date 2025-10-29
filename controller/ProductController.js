
import Product from "../models/Product.js";
import multer from "multer";
import fs from "fs";

const ProductController = {
    async get_products(req, res, next) {
        const qNew = req.query.new;
        const qCategory = req.query.category;

        try {

            let products;
            if (qNew) {
                products = await Product.find().sort({ createdAt: -1 }).limit(5);
            }
            else if (qCategory) {
                products = await Product.find({
                    categories: {
                        $in: [qCategory]
                    }
                });
            } else {
                products = await Product.find();
            }
            res.status(200).json({
                status: "success",
                products
            });
        } catch (err) {
            res.status(500).json({
                type: 'error',
                message: "Something Went wrong!",
                err
            });
        }
    },

    async get_product(req, res, next) {
        try {
            const product = await Product.findById(req.params.id);
            if (!product) {
                res.status(404).json({
                    type: 'error',
                    message: "Product doesn't exists!"
                });
            } else {
                res.status(200).json({
                    type: "success",
                    product
                });
            }
        } catch (error) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            })
        }
    },

    async create_product(req, res, next) {
        try {
            const { title, description, price, categories, size, color } = req.body;

            if (!req.file) {
                return res.status(400).json({
                    type: "error",
                    message: "Image is required.",
                });
            }

            const product = new Product({
                title,
                description,
                image: req.file.path,
                price,
                categories: categories ? categories.split(",") : [],
                size,
                color,
            });

            const savedProduct = await product.save();

            return res.status(201).json({
                type: "success",
                message: "Product created successfully.",
                data: savedProduct,
            });
        } catch (error) {
            console.error("Product creation error:", error);

            if (error.code === 11000) {
                return res.status(409).json({
                    type: "error",
                    message: "A product with this title already exists.",
                });
            }

            return res.status(500).json({
                type: "error",
                message: "Internal server error. Please try again later.",
                error: error.message,
            });
        }
    },

    async update_product(req, res, next) {
        try {
            const { id } = req.params;
            const { title, description, price, categories, size, color } = req.body;

            const product = await Product.findById(id);
            if (!product) {
                return res.status(404).json({
                    type: "error",
                    message: "Product not found.",
                });
            }

            if (req.file) {
                fs.unlink(product.image, (err) => {
                    if (err) {
                        console.error(`Error deleting image: ${err}`);
                    } else {
                        console.log(`Image '${product.image}' deleted successfully.`);
                    }
                });
                product.image = req.file.path.replace(/\\/g, "/");

            }

            if (title) product.title = title.trim();
            if (description) product.description = description.trim();
            if (price) product.price = Number(price);
            if (categories)
                product.categories = categories
                    .split(",")
                    .map((c) => c.trim())
                    .filter(Boolean);
            if (size) product.size = size.trim();
            if (color) product.color = color.trim();

            const updatedProduct = await product.save();

            return res.status(200).json({
                type: "success",
                message: "Product updated successfully.",
                data: updatedProduct,
            });
        } catch (error) {
            console.error("Product update error:", error);

            if (error.code === 11000) {
                return res.status(409).json({
                    type: "error",
                    message: "A product with this title already exists.",
                });
            }

            return res.status(500).json({
                type: "error",
                message: "Failed to update product. Please try again later.",
                error: process.env.NODE_ENV === "development" ? error.message : undefined,
            });
        }
    },

    async delete_product(req, res, next) {
        const existing = await Product.findById(req.params.id);
        if (!existing) {
            res.status(200).json({
                type: "error",
                message: "Product doesn't exists"
            })
        } else {
            try {
                fs.unlink(existing.image, (err) => {
                    if (err) {
                        console.error(`Error deleting image: ${err}`);
                    } else {
                        console.log(`Image '${existing.image}' deleted successfully.`);
                    }
                });

                await Product.findOneAndDelete(req.params.id);
                res.status(200).json({
                    type: "success",
                    message: "Product has been deleted successfully"
                });
            } catch (err) {
                res.status(500).json({
                    type: "error",
                    message: "Something went wrong please try again",
                    err
                })
            }
        }
    }
}

export default ProductController;