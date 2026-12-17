import { useState } from "react";

export function Bandeau({ message }) {
    const [fermer, setFerme] = useState(true);

    return fermer ? (
        <div className="bandeau">
            <p>{message.texte}</p>
            <button onClick={() => setFerme(!fermer)}>Fermer</button>
        </div>
    ) : (
        <div></div>
    );
}
