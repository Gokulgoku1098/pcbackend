const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        items: [
            {
                partType: {
                    type: String,
                    required: true,
                },
                name: {
                    type: String,
                    required: true
                },
                price: {
                    type: Number,
                    required: true
                }
            }
        ],

        totalPrice: {
            type: Number,
            required: true
        },

        status: {
            type: String,
            default: "pending"
        },

        paymentMethod: {
            type: String,
            required: true
        },
        Address: {
            fullName: { type: String, required: true },
            phone: { type: String, required: true },
            street: { type: String, required: true },
            city: { type: String, required: true },
            pincode: { type: String, required: true }
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
