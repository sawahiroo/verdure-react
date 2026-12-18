import {formaterPrix} from "../utils/format.js";
import { useState } from "react";

export function CartePlante({ plantes, onAjouter }) {

    const LIBELLES = { facile: "Facile", intermediaire: "Intermédiaire", expert: "Expert" };
    const PetitPrix = (plantes) => (plantes.prix < 15 ? "Petit prix" : null);
    const [nombre, setNombre] = useState(0);
    const [ouvert, setOuvert] = useState(false);

    return (
        <article className="produit" key={plantes.id}>
                <div>
                  <div className="produit-image" style={{ backgroundColor: plantes.couleur }}></div>
                  <p className="etiquette">{LIBELLES[plantes.difficulte]}</p>
                  {PetitPrix(plantes) && (
                    <p className="etiquette etiquette-prix">{PetitPrix(plantes)}</p>
                  )}
                  <h3>{plantes.nom}</h3>
                  <p className="nom-latin">{plantes.nomLatin}</p>

                  <button className="lien-details" onClick={() => setNombre(nombre + 1)}>J'aime {nombre}</button>
                  <div>
                  <button className="lien-details" onClick={() => setOuvert(!ouvert)} >{ouvert ? "Masquer" : "Details"}</button>
                  {ouvert && <p>{plantes.lumiere} <br /> {plantes.arrosage} </p>}</div>

                </div>
                <div className="produit-bas">
                  <p className="prix">{formaterPrix(plantes.prix)}</p>
                  <button type="button" className="bouton-ajouter" onClick={() => onAjouter(plantes)}>Ajouter</button>
                </div>
              </article>
    )
}