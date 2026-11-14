import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import "./Conteneur_Presentation_Images.scss";

export default function Conteneur_Presentation_Images() {
  const [buches, setBuches] = useState([]);
  const [rotation, setRotation] = useState(0);

  // Récupération des bûches actives
  useEffect(() => {
    const chargerBuches = async () => {
      try {
        const res = await fetch(`${API_URL}/api/buches?actif=1`);

        if (!res.ok) {
          throw new Error("Erreur chargement bûches");
        }

        const data = await res.json();
        setBuches(data.filter((buche) => buche.photo1));
      } catch (error) {
        console.error("Erreur carrousel bûches :", error);
      }
    };

    chargerBuches();

    const interval = setInterval(chargerBuches, 65000);

    return () => clearInterval(interval);
  }, []);

  // Rotation automatique du cube
  useEffect(() => {
    if (buches.length <= 1) {
      setRotation(0);
      return;
    }

    const interval = setInterval(() => {
      setRotation((ancienneRotation) => ancienneRotation - 90);
    }, 4200);

    return () => clearInterval(interval);
  }, [buches.length]);

  const afficherBuches = buches.length > 0;

  // Numéro du quart de tour effectué
  const numeroRotation = Math.abs(rotation / 90);

  return (
    <div className="font-image-glace">
      <div className="deuxieme-font-image-glace"></div>
      <div className="troisieme-font-image-glace"></div>

      {afficherBuches ? (
        <div className="carrousel-buches-3d">
          <div
            className="cube-buches"
            style={{
              transform: `rotateY(${rotation}deg)`,
            }}
          >
            {[0, 1, 2, 3].map((face) => {
              const buche = buches[face % buches.length];

              return (
                <div
                  key={face}
                  className={`cube-face cube-face-${face}`}
                >
                  <img
                    src={buche.photo1}
                    alt={buche.nom_buche}
                    className="image-presentation image-buche-carrousel"
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <img
          src="/images/glace3B2.png"
          alt="Glace 3 boules de différentes saveurs"
          className="image-presentation"
        />
      )}
    </div>
  );
  
}