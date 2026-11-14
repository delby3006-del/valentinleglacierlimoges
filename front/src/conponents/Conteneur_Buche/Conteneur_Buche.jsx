import Conteneur_Buche_Generique from "../Conteneur_Buches_Generique/Conteneur_Buches_Generique";
import "./Conteneur_Buche.scss";

export default function Conteneur_Buche({ onAfficherBlocChange }) {
  return (
    <div id="conteneur-buche" className="conteneur-buche">
      <h3 className="titre-buche">
        Nos Bûches{" "}
        <img
          src="/images/logoeuropeenAB.png"
          alt="Bûches"
          className="logo-bio-fond-vert-titre-buche"
        />
      </h3>

      <div className="conteneur-buche-presentation">
        <Conteneur_Buche_Generique
          onAfficherBlocChange={onAfficherBlocChange}
        />
      </div>
    </div>
  );
}