import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
  },
  {
    timestamps: true, // createdAt və updatedAt avtomatik gəlir
  }
);

const Item = mongoose.model("Item", itemSchema);

export default Item;
