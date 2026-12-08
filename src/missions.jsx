import './App.css'
import { useState, useEffect } from 'react'
import StandartP from './standartP.jsx'
import { quests } from './data/quests.js'
import { QuestCard } from './components/questCard.jsx'
function QuestPage({ filteredQuests, selecMissoes }) {
    return (
        <section className='sectPage'>
            {filteredQuests.map((quest) => {
                const { ...questData } = quest
                return (
                    <QuestCard key={quest.id} {...questData} onClick={() => selecMissoes(quest)} />
                )
            })}
        </section>
    )
}
function BtnFiltro({ filtro, setFiltro }) {
    const availableFilters = [...new Set(quests.flatMap((quest) => quest.filter ?? []))]
    const sortedFilters = [...availableFilters].sort((a, b) => a.localeCompare(b, 'pt-BR'))
    return (
        <section className='itemsFilters'>
            <button 
                type='button' 
                className={`filterButton ${filtro === 'todos' ? 'active' : ''}`} 
                aria-pressed={filtro === 'todos'} 
                onClick={() => setFiltro('todos')}
            > 
                Todos 
            </button>
            {sortedFilters.map((filter) => (
                <button 
                    type='button' 
                    className={`filterButton ${filtro === filter ? 'active' : ''}`} 
                    aria-pressed={filtro === filter} 
                    key={filter} 
                    onClick={() => setFiltro(filter)}
                > 
                    {filter.charAt(0).toUpperCase() + filter.slice(1)} 
                </button>
            ))}
        </section>
    )
}
function Missoesinfo({ isOpen, onClose, MissoesData }) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);
    if (!isOpen || !MissoesData) return null;
    return (
        <div className="overlay" onClick={onClose}>
            <aside className="sidebar-detalhes itemsCardWindow" onClick={(e) => e.stopPropagation()}>
                <button className="windowCloseBtn" onClick={onClose} title="Fechar">✕</button>
                
                <div className="itemsWindowHeader">
                    <h2>{MissoesData.title}</h2>
                    <i>{MissoesData.world}</i>
                </div>

                <div className="itemsWindowBody">
                    {MissoesData.image && (
                        <div className="windowImgBox" style={{ width: '100%', height: '220px', marginBottom: '0.5rem' }}>
                            <img src={MissoesData.image} alt={MissoesData.title} className="windowImg" />
                        </div>
                    )}
                    <div>
                        <b>Descrição:</b>
                        {Array.isArray(MissoesData.description) ? (
                            MissoesData.description.map((paragraph, index) => (
                                <p key={index} style={{ paddingLeft: '1.2rem', marginTop: '0.3rem' }}>{paragraph}</p>
                            ))
                        ) : (
                            <p style={{ marginTop: '0.3rem', whiteSpace: 'pre-line', lineHeight: '1.5' }}>
                                {MissoesData.description}
                            </p>
                        )}
                        <article className='itemStats'>
                            <span>{MissoesData.type}</span>
                            <span>Locais: {MissoesData.location}</span>
                            <span>Itens: {MissoesData.item}</span>
                            <span>Recompensa: {MissoesData.reward}</span>
                            <span>Situacao: {MissoesData.missable ? 'Perdível' : 'Não Perdível'}</span> 
                        </article>
                    </div>
                </div>
            </aside>
        </div>
    );
}
function Main({ filtro, setFiltro }) {
    return (
        <>
            <StandartP />
            <BtnFiltro setFiltro={setFiltro} filtro={filtro} />
        </>
    );
}
function MissionsP() {
    const [missoesSelec, selecMissoes] = useState(null);
    const [filtro, setFiltro] = useState('todos');
    const filteredQuests = quests.filter((quest) => {
        return filtro === 'todos' || quest.filter?.includes(filtro);
    });
    return (
        <>
            <Main filtro={filtro} setFiltro={setFiltro} />
            <div className='cardsGrid'>
                <QuestPage filteredQuests={filteredQuests} selecMissoes={selecMissoes} />
            </div>
            <Missoesinfo isOpen={Boolean(missoesSelec)} MissoesData={missoesSelec} onClose={() => selecMissoes(null)} />
        </>
    );
}
export default MissionsP;