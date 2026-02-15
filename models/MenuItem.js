const mongoose = require('mongoose');

if (mongoose.models.MenuItem) {
  delete mongoose.models.MenuItem;
}

const menuItemschema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  taste: {
    type: String,
    enum: ['sweet', 'spicy', 'salty', 'bitter', 'sour'],
    required: true,
  },
  is_drink: { type: Boolean, default: false },
  ingredients: { type: [String], default: [] },
  number_sales: { type: Number, default: 0 }
});

module.exports = mongoose.model("MenuItem", menuItemschema);
