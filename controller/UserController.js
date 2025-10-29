
import User from '../models/User.js'


const UserController = {
    async get_users(req, res, next) {
        try {
            const users = await User.find({ role: 'user' });
            res.status(200).json({
                type: "success",
                users
            });
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            });
        }

    },

    async get_user(req, res, next) {
        try {
            const user = await User.findById(req.params.id);
            const { password, ...data } = user._doc;
            res.status(200).json({
                type: "success",
                data
            });
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            });
        }
    },

    async get_stats(req, res, next) {
        const lastYear = new Date();
        lastYear.setFullYear(lastYear.getFullYear() - 1);
        try {
            const data = await User.aggregate([
                {
                    $match: {
                        createdAt: { $gte: lastYear }
                    }
                }, {
                    $project: {
                        month: { $month: "$createdAt" }
                    }
                }, {
                    $group: {
                        _id: "$month",
                        total: { $sum: 1 },
                    }
                }
            ]);

            res.status(200).json({
                type: "success",
                data
            })
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            })
        }

    },

    async update_user(req, res, next) {
        try {
            if (req.body.password) {
                req.body.password = bcrypt.hashSync(req.body.password, 10);
            }

            const updatedUser = await User.findByIdAndUpdate(req.params.id, {
                $set: req.body
            }, { new: true });

            res.status(200).json({
                type: "success",
                message: "User updated successfully",
                updatedUser
            })
        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            });
        }

    },

    async delete_user(req, res, next) {
        try {
            const deleted = await User.findByIdAndDelete({
                _id: req.params.id,
                role: { $ne: 'admin' }
            });

            if (!deleted) {
                return res.status(403).json("Deletion failed: User is an admin or user not found.");
            }

            res.status(200).json({
                type: "success",
                message: "User has been deleted successfully"
            });

        } catch (err) {
            res.status(500).json({
                type: "error",
                message: "Something went wrong please try again",
                err
            });
        }

    }

};

export default UserController;