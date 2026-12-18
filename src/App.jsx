// Presque tout le site est écrit dans ce seul composant.
// Hero et Footer sont déjà extraits : servez-vous-en comme modèles.
// Partie 1 du TP : extraire CartePlante et Header.

import { useState } from "react";
import { plantes } from "./data/plantes.js";
import { conseilsPlantes } from "./data/conseil.js";
import { bandeauMessage } from "./data/message.js";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import { CartePlante } from "./components/CartePlante.jsx";
import { Header } from "./components/Header.jsx";
import {Conseil} from "./components/Conseil.jsx";
import {Bandeau} from "./components/Bandeau.jsx";

function App() {

  const [recherche, setRecherche] = useState("");
  const [difficulte, setDifficulte] = useState("toutes");
  const [sombre, setSombre] = useState(false);
  const [panier, setPanier] = useState([]);
  const termeRecherche = recherche.trim().toLowerCase();

  function ajouterAuPanier(plante) {
    setPanier((panierActuel) => [...panierActuel, plante]);
  }

  function formaterPrix(prix) {
    return `${Number(prix).toFixed(2).replace(".", ",")} €`;
  }

  function basculerTheme() {
    setSombre(!sombre);
  }

  const planteRecherche = plantes.filter((plante) => {
    const nomPlant = plante.nom.toLowerCase().includes(termeRecherche);
    const nomLatin = plante.nomLatin.toLowerCase().includes(termeRecherche);
    return !(!nomPlant && !nomLatin);
  });

  const planteDifficulte = planteRecherche.filter((plante) => {
    if (difficulte === "toutes") return true;
    return plante.difficulte === difficulte;
  });

  return (
    <div className={sombre ? "site sombre" : "site"}>

      <Header onBasculerTheme={basculerTheme} sombre={sombre} />

      {bandeauMessage?.map((item) => (
          <Bandeau key={item.id} message={item} />
      ))}

      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>
            <p className="nb-plantes">{planteDifficulte.length} plantes</p>
          </div>

          <div className="outils">
            <input type="search" placeholder="Rechercher une plante…" value={recherche} onChange={(e) => setRecherche(e.target.value)} />
            <select onChange={(e) => setDifficulte(e.target.value)} value={difficulte}>
              <option value="toutes">Toutes les difficultés</option>
              <option value="facile">Facile</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          <div className="produits">
            {planteDifficulte.length === 0 ? (
                  <div className="message-vide">
                  <p>Aucune plante ne correspond à votre recherche.</p>
                    <button onClick={() => {setRecherche("");setDifficulte("toutes");}}>Réinitialiser la recherche</button>
                  </div>
              ) : ( planteDifficulte.map((plante) => (
                <CartePlante key={plante.id} plantes={plante} onAjouter={() => ajouterAuPanier(plante)} />)))}
          </div>
        </section>

        <aside className="panier" id="panier">
          <h2>Mon panier ({panier.length})</h2>
          {panier.length === 0 ? (
            <p className="panier-vide">Votre panier est vide.</p>
          ) : (
            <ul className="panier-lignes">
              {panier.map((plante, index) => (
                <li key={`${plante.id}-${index}`}>{plante.nom} · {formaterPrix(plante.prix)}</li>
              ))}
            </ul>
          )}
          <p className="panier-total">
            Total : {formaterPrix(panier.reduce((total, plante) => total + Number(plante.prix), 0))}
          </p>
          <button type="button" className="bouton" onClick={() => setPanier([])}>Vider le panier</button>
        </aside>
      </div>
      {conseilsPlantes.map((conseilsPlante) => (
          <Conseil key={conseilsPlante.id} titre={conseilsPlante.titre} texte={conseilsPlante.texte} />
      ))}
      <Footer />
    </div>
  );
}

export default App;
