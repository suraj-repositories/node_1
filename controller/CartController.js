
import Cart from '../models/Cart.js';

const CartController = {
    async get_carts(req, res, next) {
        try {
            const carts = await Cart.find();
            res.status(200).json({
                type: 'success',
                carts
            });
        } catch (err) {
            res.status(500).json({
                type: 'error',
                message: 'Something went wrong, Please try again',
                err
            });
        }
    },
    async get_cart(req, res, next) {
        try {
            const cart = await Cart.findOne({ userId: req.params.userId });
            if (!cart) {
                res.status(404).json({
                    type: "error",
                    message: "User doesn't exists"
                })
            } else {
                res.status(200).json({
                    type: "success",
                    cart
                })
            }
        } catch (err) {
            res.status(500).json({
                type: 'error',
                message: 'Something went wrong, Please try again',
                err
            });
        }
    },
    async create_cart(req, res, next) {
        const newCart = new Cart(req.body);
        try {
            const savedCart = await newCart.save();
            res.status(201).json({
                type: "success",
                message: "Product added successfully",
                savedCart
            });
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            })
        }
    },
    async update_cart(req, res, next) {
        try {
            const updatedCart = await Cart.findByIdAndUpdate(req.params.id, {
                $set: req.body
            },
                { new: true }
            );
            res.status(200).json({
                type: "success",
                message: "Cart updated successfully",
                updatedCart
            })
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            })
        }
    },
    async delete_cart(req, res, next) {
        try {
            await Cart.findOneAndDelete(req.params.id);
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
    },

};

export default CartController;