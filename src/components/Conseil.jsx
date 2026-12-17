export function Conseil({ titre, texte }) {
    return (
        <div className="conseil">
            <h2 className="intro">«{titre}»</h2><p>{texte}</p>
        </div>
    )
}