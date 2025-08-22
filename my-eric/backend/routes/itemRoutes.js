import express from "express";
import Item from "../models/itemModel.js";

const router = express.Router();

// ✅ Bütün itemləri gətir
router.get("/", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Yeni item əlavə et
router.post("/", async (req, res) => {
  try {
    const newItem = new Item(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Mövcud item-i yenilə
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,        // JSON ilə göndərilən data
      { new: true }    // yenilənmiş obyekt qaytar
    );
    if (!updatedItem) return res.status(404).json({ error: "Item tapılmadı" });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Mövcud item-i sil
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Item tapılmadı" });
    res.json({ message: "Item silindi" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
