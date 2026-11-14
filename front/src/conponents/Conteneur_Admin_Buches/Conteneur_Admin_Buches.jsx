import Conteneur_Buches_Generique from "../Conteneur_Buches_Generique/Conteneur_Buches_Generique";
import "../Conteneur_Admin_Buches/Conteneur_Admin_Buches.scss";

export default function Conteneur_Admin_Buches() {
  return (
    <section className="buches" id="section-buches">
      <div className="conteneur-buches">
        <h2 className="conteneur-buches-titre">Bûches de Noël</h2>
        <Conteneur_Buches_Generique afficherCheckbox={true} />
      </div>
    </section>
  );
}