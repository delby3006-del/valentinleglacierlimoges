require("dotenv").config();

const express = require("express");
const cors = require("cors");

const glacesRoutes = require("./routes/glaces");
const italiennesRoutes = require("./routes/italiennes");
const granitesRoutes = require("./routes/granites");
const gourmandisesRoutes = require("./routes/gourmandises");
const boissonsRoutes = require("./routes/boissons");
const connexionRoutes = require("./routes/connexion");
const allergenesTVRoutes = require("./routes/allergenesTV");
const TVAnglais = require("./routes/TVAnglais");
const statutBoutiqueRoutes = require("./routes/statutBoutique");
const buchesRoutes = require("./routes/buches");


const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/glaces", glacesRoutes);
app.use("/api/italiennes", italiennesRoutes);
app.use("/api/granites", granitesRoutes);
app.use("/api/gourmandises", gourmandisesRoutes);
app.use("/api/boissons", boissonsRoutes);
app.use("/api/connexion", connexionRoutes);
app.use("/api/allergenes", allergenesTVRoutes);
app.use("/api/tv-anglais", TVAnglais);
app.use("/api/statut-boutique", statutBoutiqueRoutes);
app.use("/api/buches", buchesRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
