const express = require("express");
const router = express.Router();
const Ubicacion = require("../models/Ubicacion");

router.get("/", async (req, res) => {
  try {
    const { email } = req.query;

    const filtro = email ? { email } : {};
    const data = await Ubicacion.find(filtro).sort({ fecha: -1, _id: -1 });

    return res.json({ ok: true, data });
  } catch (e) {
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Ubicacion.findById(id);

    if (!item) return res.status(404).json({ ok: false, msg: "No encontrado" });

    return res.json({ ok: true, data: item });
  } catch (e) {
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { usuario, email, lat, lng } = req.body;

    const updated = await Ubicacion.findByIdAndUpdate(
      id,
      { usuario, email, lat, lng },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ ok: false, msg: "No encontrado" });

    return res.json({ ok: true, data: updated });
  } catch (e) {
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Ubicacion.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ ok: false, msg: "No encontrado" });

    return res.json({ ok: true, msg: "Eliminado", data: deleted });
  } catch (e) {
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

module.exports = router;