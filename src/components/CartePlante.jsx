import {formaterPrix} from "../utils/format.js";

export function CartePlante({ plantes }) {

    const LIBELLES = { facile: "Facile", intermediaire: "Intermédiaire", expert: "Expert" };

    return (
        <article className="produit" key={plantes.id}>
            <div>
                <div className="produit-image" style={{ backgroundColor: plantes.couleur }}></div>
                <p className="etiquette">{LIBELLES[plantes.difficulte]}</p>
                <h3>{plantes.nom}</h3>
                <p className="nom-latin">{plantes.nomLatin}</p>
            </div>
            <div className="produit-bas">
                <p className="prix">{formaterPrix(plantes.prix)}</p>
                <button type="button" className="bouton-ajouter">Ajouter</button>
            </div>
        </article>
    )
}