
import express from "express";
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";
import User from '../models/User.js'

import api_config from "../config/api_config.js";

const AuthController = {

    /* create new user */
    async create_user(req, res, next) {
        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: bcrypt.hashSync(req.body.password, 10)
        });

        try {
            const user = await newUser.save();
            res.status(201).json({
                type: 'success',
                message: "User has been created successfuly",
                user
            })
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            })
        }
    },

    /* login existing user */
    async login_user(req, res) {
        const user = await User.findOne({ username: req.body.username });
 
        if (!user || !bcrypt.compareSync(req.body.password, user.password)) {
            res.status(500).json({
                type: "error",
                message: "User not exists or invalid credentials",
            });
        } else {
            const accessToken = jwt.sign({
                id: user._id,
                role: user.role,
            }, api_config.jwt_secret,
                { expiresIn: "1d" });
 

            const { password, ...data } = user._doc;

            res.status(200).json({
                type: "success",
                message: "Successfully logged",
                ...data,
                accessToken
            })

        }

    }
};

export default AuthController;