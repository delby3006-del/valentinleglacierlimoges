import "./Conteneur_TV_Principale_Noel.scss";
import { useEffect, useState } from "react";
import { API_URL } from "../../config";

const buches = [
  {
    nom: "Délice italienne",
    entiere:
      "/images/Buches/buches-detourees/delice-italienne-entiere.png",
    coupe: "/images/Buches/buches-detourees/delice-italienne-coupe.png",
  },
  {
    nom: "Douceur d’Ardèche",
    entiere:
      "/images/Buches/buches-detourees/douceur-ardeche-entiere.png",
    coupe: "/images/Buches/buches-detourees/douceur-ardeche-coupe.png",
  },
  {
    nom: "Fraîcheur fruitée",
    entiere:
      "/images/Buches/buches-detourees/fraicheur-fruitee-entiere.png",
    coupe: "/images/Buches/buches-detourees/fraicheur-fruitee-coupe.png",
  },
  {
    nom: "Voyage gourmand",
    entiere:
      "/images/Buches/buches-detourees/voyage-gourmand-entiere.png",
    coupe: "/images/Buches/buches-detourees/voyage-gourmand-coupe.png",
  },
];

export default function Conteneur_TV_Principale_Noel() {
  const [cremes, setCremes] = useState([]);
  const [sorbets, setSorbets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");
  const [indexBuche, setIndexBuche] = useState(0);

  const trierAlphabetique = (liste) => {
    return [...liste].sort((a, b) =>
      a.nom_glace.localeCompare(b.nom_glace, "fr", {
        sensitivity: "base",
      }),
    );
  };

const [transitionBuche, setTransitionBuche] = useState(false);

  const creerColonnes = (liste, nombreParColonne = 13) => {
    const colonnes = [];

    for (let i = 0; i < liste.length; i += nombreParColonne) {
      colonnes.push(liste.slice(i, i + nombreParColonne));
    }

    return colonnes;
  };

  // const relancerVideoPereNoel = (e) => {
  //   const video = e.currentTarget;

  //   video.classList.add("cachee");

  //   setTimeout(() => {
  //     if (!video.isConnected) return;

  //     video.currentTime = 0;

  //     video
  //       .play()
  //       .then(() => {
  //         video.classList.remove("cachee");
  //       })
  //       .catch((error) => {
  //         console.error("Erreur vidéo Père Noël :", error);
  //       });
  //   }, 120000);
  // };

  const creerClasseAllergene = (allergene) => {
    return allergene
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/œ/g, "oe")
      .replace(/\s+/g, "-");
  };

  useEffect(() => {
    const chargerGlacesTV = async () => {
      try {
        setErreur("");

        const res = await fetch(`${API_URL}/api/allergenes/glaces`);

        if (!res.ok) {
          throw new Error("Erreur serveur");
        }

        const data = await res.json();

        setCremes(
          trierAlphabetique(
            data.filter((glace) => Number(glace.id_type) === 1),
          ),
        );

        setSorbets(
          trierAlphabetique(
            data.filter((glace) => Number(glace.id_type) === 2),
          ),
        );
      } catch (error) {
        console.error("Erreur chargement glaces TV :", error);
        setErreur("Impossible de charger les glaces");
      } finally {
        setLoading(false);
      }
    };

    chargerGlacesTV();

    const interval = setInterval(chargerGlacesTV, 65000);

    return () => clearInterval(interval);
  }, []);

 useEffect(() => {
  let timeout;

  const interval = setInterval(() => {
    setTransitionBuche(true);

    timeout = setTimeout(() => {
      setIndexBuche((index) => (index + 1) % buches.length);
      setTransitionBuche(false);
    }, 700);
  }, 45000);

  return () => {
    clearInterval(interval);
    clearTimeout(timeout);
  };
}, []);

  useEffect(() => {
    let wakeLock = null;

    const activerWakeLock = async () => {
      try {
        if ("wakeLock" in navigator) {
          wakeLock = await navigator.wakeLock.request("screen");
        }
      } catch (err) {
        console.error("Erreur Wake Lock :", err);
      }
    };

    activerWakeLock();

    const interval = setInterval(() => {
      window.dispatchEvent(new Event("mousemove"));
    }, 30000);

    return () => {
      clearInterval(interval);

      if (wakeLock) {
        wakeLock.release();
      }
    };
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (erreur) return <p>{erreur}</p>;

  const bucheActuelle = buches[indexBuche];

  return (
    <main className="tv-page-noel">
      <section className="tv-header">
        <img
          className="tv-logo-valentin"
          src="/images/logo_valentin.png"
          alt="Logo Valentin le glacier"
        />

        <h1>Notre sélection de parfums</h1>

        <img
          className="tv-logo-bio"
          src="/images/logo_bio.png"
          alt="Logo agriculture biologique"
        />
      </section>

      <section className="tv-prix">
        <p className="tv-prix-titre-noel">
          1 boule
          <span className="tv-prix-valeur-noel">3,70 €</span>
        </p>

        <p className="tv-prix-titre-noel">
          2 boules
          <span className="tv-prix-valeur-noel">6,00 €</span>
        </p>

        <p className="tv-prix-titre-noel">
          3 boules
          <span className="tv-prix-valeur-noel">7,90 €</span>
        </p>

        <p className="tv-prix-titre-noel">
          Milkshake
          <span className="tv-prix-valeur-noel">6,80 €</span>
        </p>

        <p className="tv-prix-titre-noel">
          + chantilly maison
          <span className="tv-prix-valeur-noel">1,40 €</span>
        </p>
      </section>

      <section
        className={`tv-contenu ${
          cremes.length >= 24 ? "cremes-large" : ""
        }`}
      >
        {/* <video
          className="tv-video-pere-noel"
          src="/images/Noel/noel.webm"
          autoPlay
          muted
          // playsInline
          onEnded={relancerVideoPereNoel}
        /> */}

        <div className="tv-colonne">
          <h2>
            Crèmes Glacées
            <span className="tv-allergene-rond allergene-lait"></span>
          </h2>

          <div className="tv-liste-glaces">
            {creerColonnes(cremes).map((colonne, indexColonne) => (
              <ul
                className="tv-liste-colonne"
                key={`cremes-colonne-${indexColonne}`}
              >
                {colonne.map((glace) => (
                  <li className="nom-noel" key={glace.id_glace}>
                    <span className="tv-nom-glace-noel">
                      {glace.nom_glace === "Tiramisu" ? (
                        <>
                          Tiramisu
                          <span className="tv-sous-nom-glace">
                            à l’amaretto
                          </span>
                        </>
                      ) : (
                        glace.nom_glace
                      )}

                      {Number(glace.bio) !== 1 && (
                        <span className="tv-mention-non-bio">
                          {" "}
                          Non BIO
                        </span>
                      )}
                    </span>

                    {glace.allergenes?.length > 0 && (
                      <span className="tv-allergenes">
                        {glace.allergenes
                          .filter(
                            (allergene) =>
                              allergene.toLowerCase() !== "lait",
                          )
                          .map((allergene) => (
                            <span
                              key={allergene}
                              className={`tv-allergene-rond allergene-${creerClasseAllergene(
                                allergene,
                              )}`}
                              title={allergene}
                            />
                          ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div
  className={`tv-galerie-buches ${
    transitionBuche ? "en-transition" : ""
  }`}
>
          <h2>{bucheActuelle.nom}</h2>

          <img
  key={`${bucheActuelle.nom}-entiere`}
  className="tv-buche-entiere"
  src={bucheActuelle.entiere}
  alt={`${bucheActuelle.nom}, bûche entière`}
/>

<img
  key={`${bucheActuelle.nom}-coupe`}
  className="tv-buche-coupe"
  src={bucheActuelle.coupe}
  alt={`${bucheActuelle.nom}, coupe`}
/>
<div className="tv-buche-prix">
  <p>
  <span className="titre-buche">La bûche</span>
  <br />
  36,90 €
  <br />
  (environ 8/10 parts)
</p>

</div>
        </div>

        <div className="tv-colonne">
          <h2>Sorbets</h2>

          <div className="tv-liste-glaces">
            {creerColonnes(sorbets, 12).map((colonne, indexColonne) => (
              <ul
                className="tv-liste-colonne"
                key={`sorbets-colonne-${indexColonne}`}
              >
                {colonne.map((glace) => (
                  <li key={glace.id_glace}>
                    <span className="tv-nom-glace-noel">
                      {glace.nom_glace === "Citronnelle fleur de Pois"
                        ? "Citronnelle"
                        : glace.nom_glace}

                      {Number(glace.bio) !== 1 && (
                        <span className="tv-mention-non-bio">
                          {" "}
                          Non BIO
                        </span>
                      )}
                    </span>

                    {glace.allergenes?.length > 0 && (
                      <span className="tv-allergenes">
                        {glace.allergenes.map((allergene) => (
                          <span
                            key={allergene}
                            className={`tv-allergene-rond allergene-${creerClasseAllergene(
                              allergene,
                            )}`}
                            title={allergene}
                          />
                        ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="tv-legende-allergenes">
        <div className="legende-item">
          <span className="tv-allergene-rond allergene-lait"></span>
          <p>Lait</p>
        </div>

        <div className="legende-item">
          <span className="tv-allergene-rond allergene-oeufs"></span>
          <p>Œufs</p>
        </div>

        <div className="legende-item">
          <span className="tv-allergene-rond allergene-fruits-a-coque"></span>
          <p>Fruits à coque</p>
        </div>

        <div className="legende-item">
          <span className="tv-allergene-rond allergene-arachides"></span>
          <p>Arachides</p>
        </div>

        <div className="legende-item">
          <span className="tv-allergene-rond allergene-gluten"></span>
          <p>Gluten</p>
        </div>

        <div className="legende-item">
          <span className="tv-allergene-rond allergene-sesame"></span>
          <p>Sésame</p>
        </div>

        <div className="legende-item">
          <span className="tv-allergene-rond allergene-soja"></span>
          <p>Soja</p>
        </div>
      </section>

      <section className="tv-bas">
        <video
          className="tv-video-renne"
          src="/images/Noel/renne.webm"
          autoPlay
          muted
          playsInline
          onEnded={(e) => {
            const video = e.currentTarget;
            video.classList.add("cachee");

            setTimeout(() => {
              if (!video.isConnected) return;

              video.currentTime = 0;

              video
                .play()
                .then(() => video.classList.remove("cachee"))
                .catch((error) => {
                  console.error("Erreur vidéo renne :", error);
                });
            }, 2000);
          }}
        />

        <img
          className="tv-logo-terrea-delice"
          src="/images/logo_terreadelice.png"
          alt="Logo Terre de délice, fournisseur de glaces pour Valentin le glacier"
        />

        <div className="tv-centre">
          <p>En pot ou en cornet ?</p>
          <p>Possibilité de cornet sans gluten</p>
        </div>

        <div className="tv-emporter">
          <p>Large choix de ½ litre à emporter</p>
          <p>12,00 € le pot</p>
          <p>(environ 6 boules)</p>
        </div>
      </section>
    </main>
  );
}