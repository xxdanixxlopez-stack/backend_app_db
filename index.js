require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Ubicacion = require("./models/Ubicacion");
const paymentsRouter = require("./routes/payments");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB conectado"))
  .catch((err) => console.log(" Error Mongo:", err));

app.get("/", (req, res) => {
  res.send("Servidor activo ");
});

app.use("/api/payments", paymentsRouter);

app.post("/api/ubicaciones", async (req, res) => {
  try {
    const { usuario, email, lat, lng } = req.body;

    if (!usuario || !email || lat === undefined || lng === undefined) {
      return res.status(400).json({ ok: false, msg: "Faltan datos" });
    }

    const nuevo = await Ubicacion.create({ usuario, email, lat, lng });
    console.log("Guardado:", nuevo);

    return res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    console.log(" Error POST /api/ubicaciones:", e);
    return res.status(500).json({ ok: false, msg: e.message });
  }
});


app.get("/api/ubicaciones", async (req, res) => {
  try {
    const { email } = req.query;
    const filtro = email ? { email } : {};

    const data = await Ubicacion.find(filtro).sort({ _id: -1 });
    return res.json({ ok: true, data });
  } catch (e) {
    console.log(" Error GET /api/ubicaciones:", e);
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

app.get("/api/ubicaciones/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Ubicacion.findById(id);

    if (!item) return res.status(404).json({ ok: false, msg: "No encontrado" });

    return res.json({ ok: true, data: item });
  } catch (e) {
    console.log(" Error GET /api/ubicaciones/:id:", e);
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

app.put("/api/ubicaciones/:id", async (req, res) => {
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
    console.log(" Error PUT /api/ubicaciones/:id:", e);
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

app.delete("/api/ubicaciones/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Ubicacion.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ ok: false, msg: "No encontrado" });

    return res.json({ ok: true, msg: "Eliminado", data: deleted });
  } catch (e) {
    console.log(" Error DELETE /api/ubicaciones/:id:", e);
    return res.status(500).json({ ok: false, msg: e.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server corriendo en http://localhost:${PORT}`));