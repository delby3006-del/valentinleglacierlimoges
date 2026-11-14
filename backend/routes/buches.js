const express = require("express");
const router = express.Router();
const db = require("../db");
const authAdmin = require("../middlewares/authAdmin");

// GET /api/buches
router.get("/", async (req, res) => {
  const { actif } = req.query;

  let sql = `
    SELECT
      id_buche,
      nom_buche,
      description,
      photo1,
      photo2,
      photo3,
      actif,
      indisponible
    FROM buches
  `;

  if (actif === "1") {
    sql += `
      WHERE actif = 1
    `;
  }

  sql += `
    ORDER BY id_buche
  `;

  try {
    const result = await db.query(sql);

    res.json(result.rows);
  } catch (error) {
    console.error("Erreur GET buches :", error);
    res.status(500).json({ erreur: "Erreur serveur" });
  }
});

// PUT /api/buches/:id/actif
router.put("/:id/actif", authAdmin, async (req, res) => {
  const { id } = req.params;
  const { actif } = req.body;

  if (actif !== 0 && actif !== 1) {
    return res.status(400).json({
      erreur: "actif doit être 0 ou 1",
    });
  }

  try {
    const result = await db.query(
      `
      UPDATE buches
      SET actif = $1
      WHERE id_buche = $2
      RETURNING id_buche, nom_buche, actif
      `,
      [actif, id],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        erreur: "Bûche introuvable",
      });
    }

    res.json({
      message: "Statut de la bûche mis à jour",
      buche: result.rows[0],
    });
  } catch (error) {
    console.error("Erreur PUT actif bûche :", error);
    res.status(500).json({ erreur: "Erreur serveur" });
  }
});

// PUT /api/buches/:id/indisponible
router.put("/:id/indisponible", authAdmin, async (req, res) => {
  const { id } = req.params;
  const { indisponible } = req.body;

  if (indisponible !== 0 && indisponible !== 1) {
    return res.status(400).json({
      erreur: "indisponible doit être 0 ou 1",
    });
  }

  try {
    const result = await db.query(
      `
      UPDATE buches
      SET indisponible = $1
      WHERE id_buche = $2
      RETURNING id_buche, nom_buche, indisponible
      `,
      [indisponible, id],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        erreur: "Bûche introuvable",
      });
    }

    res.json({
      message: "Indisponible de la bûche mise à jour",
      buche: result.rows[0],
    });
  } catch (error) {
    console.error("Erreur PUT indisponible bûche :", error);
    res.status(500).json({ erreur: "Erreur serveur" });
  }
});

module.exports = router;