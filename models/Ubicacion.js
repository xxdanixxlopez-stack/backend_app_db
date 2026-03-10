const mongoose = require("mongoose");

const UbicacionSchema = new mongoose.Schema({
  usuario: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },

  fecha: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Ubicacion", UbicacionSchema);