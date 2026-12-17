export function Conseil({ titre, texte }) {
    return (
        <section className="conseil">
            <h2 className="intro">«{titre}»</h2><p>{texte}</p>
        </section>
    )
}