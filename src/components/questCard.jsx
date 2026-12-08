export function QuestCard({ title, world, type, location, item, reward, missable, image, filter = [], onClick }) {
    const filtersClasses = filter.map((f) => `filter-${f}`).join(" ");
    return (
        <section className={`cardContainer ${filtersClasses}`} onClick={onClick}>
            <article className='cardPrincipal'>
                <div className="cardHeader">
                    <h2>{title}</h2>
                    <i>{world}</i>
                </div>
                {image && <img src={image} alt={title} />}
            </article>
            <article className='itemStats'>
                <span>{type}</span>
                <span>Locais: {location}</span>
                <span>Itens: {item}</span>
                <span>Recompensa: {reward}</span>
                <span style={{ display: 'flex', justifySelf: '-ms-center' }}>
                    Situacao: {missable ? 'Perdível' : 'Não Perdível'}
                </span> 
            </article>
        </section>
    );
}