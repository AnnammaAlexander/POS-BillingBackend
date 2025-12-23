const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");

// Add Customer
router.post("/add", async (req, res) => {
  try {
    const { name, phone, email, discountPercentage } = req.body;
    const newCustomer = new Customer({
      name,
      phone,
      email,
      discountPercentage,
    });
    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Phone number already exists" });
    }
    res.status(500).json({ error: error.message });
  }
});

// Get All Customers
router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Customer
router.put("/:id", async (req, res) => {
  try {
    const { name, phone, email, discountPercentage } = req.body;
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      { name, phone, email, discountPercentage },
      { new: true }
    );
    res.json(updatedCustomer);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Phone number already exists" });
    }
    res.status(500).json({ error: error.message });
  }
});

// Delete Customer
router.delete("/:id", async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
