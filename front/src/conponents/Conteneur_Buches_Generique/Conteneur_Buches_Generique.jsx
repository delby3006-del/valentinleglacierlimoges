import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { fetchAdmin } from "../../utils/fetchAdmin";
import "./Conteneur_Buches_Generique.scss";

export default function Conteneur_Buches_Generique({
  afficherCheckbox = false,
  onAfficherBlocChange,
  version = "normal",
}) {
  const [buches, setBuches] = useState([]);
  const [chargementTermine, setChargementTermine] = useState(false);

  const chargerBuches = async () => {
    try {
      setChargementTermine(false);

      const url = afficherCheckbox
        ? `${API_URL}/api/buches`
        : `${API_URL}/api/buches?actif=1`;

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Erreur serveur");
      }

      const data = await res.json();
      setBuches(data);
    } catch (error) {
      console.error("Erreur chargement bûches :", error);
    } finally {
      setChargementTermine(true);
    }
  };

  useEffect(() => {
    chargerBuches();

    // Actualisation automatique toutes les 65 secondes
    const interval = setInterval(chargerBuches, 65000);

    return () => clearInterval(interval);
  }, [afficherCheckbox]);

  // Activation / désactivation d'une bûche
  const changerActif = async (idBuche, nouvelEtat) => {
    try {
      const res = await fetchAdmin(
        `${API_URL}/api/buches/${idBuche}/actif`,
        {
          method: "PUT",
          body: JSON.stringify({
            actif: nouvelEtat ? 1 : 0,
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Erreur modification bûche");
      }

      setBuches((anciennesBuches) =>
        anciennesBuches.map((buche) =>
          buche.id_buche === idBuche
            ? { ...buche, actif: nouvelEtat }
            : buche,
        ),
      );
    } catch (error) {
      console.error("Erreur changement actif bûche :", error);
    }
  };

  // Modification de la disponibilité
  const changerIndisponible = async (idBuche, nouvelEtat) => {
    try {
      const res = await fetchAdmin(
        `${API_URL}/api/buches/${idBuche}/indisponible`,
        {
          method: "PUT",
          body: JSON.stringify({
            indisponible: nouvelEtat ? 1 : 0,
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Erreur modification indisponible");
      }

      setBuches((anciennesBuches) =>
        anciennesBuches.map((buche) =>
          buche.id_buche === idBuche
            ? { ...buche, indisponible: nouvelEtat }
            : buche,
        ),
      );
    } catch (error) {
      console.error("Erreur changement indisponible :", error);
    }
  };

  // Filtrage pour les visiteurs
  const buchesActives = buches.filter(
    (buche) => buche.actif === true || Number(buche.actif) === 1,
  );

  useEffect(() => {
    if (!afficherCheckbox && onAfficherBlocChange && chargementTermine) {
      onAfficherBlocChange(buchesActives.length > 0);
    }
  }, [
    afficherCheckbox,
    chargementTermine,
    buchesActives.length,
    onAfficherBlocChange,
  ]);

  if (!afficherCheckbox && !chargementTermine) {
    return null;
  }

  if (!afficherCheckbox && buchesActives.length === 0) {
    return null;
  }

  const buchesAAfficher = afficherCheckbox ? buches : buchesActives;

  return (
    <div
      className={
        afficherCheckbox
          ? "buches-generique admin"
          : `buches-generique visiteur ${version}`
      }
    >
      {buchesAAfficher.map((buche) => {
        const bucheActive = Boolean(buche.actif);
        const bucheIndisponible = Boolean(buche.indisponible);
        const photoAffichee = afficherCheckbox ? buche.photo1 : buche.photo2;
        const afficherRupture = !afficherCheckbox && bucheIndisponible;

        return (
          <div
            className={bucheActive ? "buche actif" : "buche inactif"}
            key={buche.id_buche}
          >
            {afficherCheckbox && (
              <div className="buche-commandes">
                <label>
                  <input
                    className="checkbox"
                    type="checkbox"
                    checked={bucheActive}
                    onChange={(e) =>
                      changerActif(buche.id_buche, e.target.checked)
                    }
                  />
                  Actif
                </label>

                <label>
                  <input
                    className="checkbox"
                    type="checkbox"
                    checked={bucheIndisponible}
                    onChange={(e) =>
                      changerIndisponible(buche.id_buche, e.target.checked)
                    }
                  />
                  Rupture de stock
                </label>
              </div>
            )}

            {afficherCheckbox && (
  <h3 className="buche-nom">{buche.nom_buche}</h3>
)}

            {photoAffichee && (
              <div className="buche-photo-conteneur">
                <img
                  className="buche-photo"
                  src={photoAffichee}
                  alt={buche.nom_buche}
                />

                {afficherRupture && (
                  <p className="buche-indisponible">Rupture de stock</p>
                )}
              </div>
            )}

            {buche.description && (
              <p className="buche-description">{buche.description}</p>
            )}

            {!photoAffichee && afficherRupture && (
              <p className="buche-indisponible">Rupture de stock</p>
            )}
          </div>
        );
      })}
    </div>
  );
}