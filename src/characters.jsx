import { useState } from "react";
import StandartP from './standartP.jsx';
import experiment667Img from './assets/personagensImg/experiment667.webp';
import farwayHeroImg from './assets/personagensImg/Faraway_Hero.webp';
import farwayKelImg from './assets/personagensImg/Faraway_Kel.webp';
import farwayAubreyImg from './assets/personagensImg/Farway_Aubrey.webp';
import headspaceAubreyImg from './assets/personagensImg/Headspace_Aubrey.webp';
import headspaceHeroImg from './assets/personagensImg/Headspace_Hero.webp';
import headspaceKelImg from './assets/personagensImg/Headspace_Kel.webp';
import headspaceMariImg from './assets/personagensImg/Headspace_Mari.webp';
import omoriImg from './assets/personagensImg/omori.webp';
import somethingImg from './assets/personagensImg/Something.webp';
import sunnyImg from './assets/personagensImg/sunny.webp';
import './App.css';

function CharactersCard({ id, name, description, image, filters = [], details, spoilers }) {
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [spoilersVisible, setSpoilersVisible] = useState(false);
    const filterClasses = filters.map((filter) => `filter-${filter}`).join(" ");

    return (
        <div className={`itemCharacter ${filterClasses}`} id={id} data-filters={filters.join(" ")}>
            <article className='itemCharactersContent'>
                <h2>{name}</h2>
                <p>{description}</p>
                {details?.length > 0 && detailsOpen && (
                    <div className="extraContent">
                        {details.map((paragraph, index) => (<p key={index}>{paragraph}</p>))}
                    </div>
                )}
                {spoilers?.length > 0 && spoilersVisible && (
                    <div className="spoilerSection">
                        {spoilers.map((paragraph, index) => (<p key={index}>{paragraph}</p>))}
                    </div>
                )}
                <div className="btnGrid">
                    {details?.length > 0 && (
                        <div className="btnContainer">
                            <button className="btn" type="button" onClick={() => setDetailsOpen((open) => !open)}>
                                {detailsOpen ? 'Recolher Detalhes' : 'Expandir Detalhes'}
                            </button>
                        </div>
                    )}
                    {spoilers?.length > 0 && (
                        <div className="btnContainer">
                            <button className="btn" type="button" onClick={() => setSpoilersVisible((open) => !open)}>
                                {spoilersVisible ? 'Ocultar Spoilers' : 'Revelar Spoilers'}
                            </button>
                        </div>
                    )}
                </div>
            </article>
            <div className="sideCardCharacters">
                <div className="imgCardCharacters">
                    <img src={image} alt={name} />
                </div>
            </div>
        </div>
    );
}

function CharactersP() {
    const characters = [
        {
            id: "experiment667",
            name: "Experiment 667",
            description: "Uma criatura misteriosa encontrada no laboratório secreto do jogo.",
            image: experiment667Img,
            filters: ["headspace", "secreto", 'secundário'],
            details: [
                "Aparece em áreas ocultas ligadas a experimentos e memórias reprimidas.",
                "Possui visual incomum que destoa dos habitantes comuns do Headspace."
            ],
            spoilers: [
                "Está associado às camadas mais profundas e perturbadoras do subconsciente."
            ]
        },
        {
            id: "farwayHero",
            name: "Hero (Faraway)",
            description: "A versão mais velha e madura de Hero no mundo real de Faraway Town.",
            image: farwayHeroImg,
            filters: ["farway", "principal"],
            details: [
                "Mantém o jeito atencioso, calmo e acolhedor com o antigo grupo de amigos.",
                "Segue com a paixão por cozinhar e cuidar das pessoas ao redor."
            ]
        },
        {
            id: "farwayKel",
            name: "Kel (Faraway)",
            description: "A versão adolescente de Kel em Faraway Town, cheio de energia e iniciativa.",
            image: farwayKelImg,
            filters: ["farway", "principal"],
            details: [
                "É quem toma a frente para reconectar os amigos após anos afastados.",
                "Continua animado, espontâneo e fã de basquete e refrigerante."
            ]
        },
        {
            id: "farwayAubrey",
            name: "Aubrey (Faraway)",
            description: "A versão de Aubrey no mundo real, com visual marcante e postura combativa.",
            image: farwayAubreyImg,
            filters: ["farway", "principal"],
            details: [
                "Assumiu uma postura dura e protetora diante das mágoas do passado.",
                "Carrega um taco com pregos como símbolo de defesa e rebeldia."
            ],
            spoilers: [
                "A mudança de comportamento reflete a dor pela perda de Mari e o afastamento do grupo."
            ]
        },
        {
            id: "headspaceAubrey",
            name: "Aubrey (Headspace)",
            description: "A versão idealizada de Aubrey no Headspace, corajosa e determinada.",
            image: headspaceAubreyImg,
            filters: ["headspace", "principal"],
            details: [
                "Luta usando um bicho de pelúcia como arma e tem forte senso de justiça.",
                "Demonstra carinho especial por Omori e afeto evidente por Kel nas interações."
            ]
        },
        {
            id: "headspaceHero",
            name: "Hero (Headspace)",
            description: "O irmão mais velho responsável e gentil do grupo no Headspace.",
            image: headspaceHeroImg,
            filters: ["headspace", "principal"],
            details: [
                "Costuma cuidar do bem-estar da equipe e preparar refeições para curar o grupo.",
                "Tem personalidade carismática, educada e protetora."
            ]
        },
        {
            id: "headspaceKel",
            name: "Kel (Headspace)",
            description: "O companheiro energético, otimista e impulsivo das aventuras no Headspace.",
            image: headspaceKelImg,
            filters: ["headspace", "principal"],
            details: [
                "Sempre pronto para animar o clima e puxar conversas ou brincadeiras.",
                "Tem forte entrosamento em combate e dinamismo com o restante do grupo."
            ]
        },
        {
            id: "headspaceMari",
            name: "Mari (Headspace)",
            description: "A irmã mais velha carinhosa que acolhe o grupo com piqueniques e apoio no Headspace.",
            image: headspaceMariImg,
            filters: ["headspace", "principal"],
            details: [
                "Funciona como ponto de descanso, incentivo e afeto ao longo da jornada.",
                "Demonstra paciência e carinho com todos os amigos."
            ]
        },
        {
            id: "omori",
            name: "Omori",
            description: "O protagonista silencioso e inexpressivo do Headspace.",
            image: omoriImg,
            filters: ["headspace", "principal"],
            details: [
                "Vive no Espaço Branco e lidera o grupo nas aventuras pelo Headspace.",
                "Empunha uma faca brilhante e mantém expressão serena mesmo em batalhas."
            ],
            spoilers: [
                "Foi criado como uma defesa mental de Sunny para evitar encarar a verdade."
            ]
        },
        {
            id: "something",
            name: "Something",
            description: "Uma figura sombria e inquietante ligada aos medos e traumas da história.",
            image: somethingImg,
            filters: ["headspace"],
            details: [
                "Surge em momentos de tensão psicológica, corredores escuros e confrontos internos.",
                "Sua presença provoca desconforto imediato e altera o tom das cenas."
            ],
            spoilers: [
                "Representa a culpa e o trauma relacionados à morte de Mari."
            ]
        },
        {
            id: "sunny",
            name: "Sunny",
            description: "O garoto quieto e introspectivo do mundo real que passou anos isolado.",
            image: sunnyImg,
            filters: ["farway", "principal"],
            details: [
                "Observa o mundo ao redor com calma e imaginação aguçada.",
                "Precisa enfrentar as consequências do passado para seguir em frente."
            ],
            spoilers: [
                "É o verdadeiro garoto por trás de Omori e o responsável acidental pela queda de Mari."
            ]
        }
    ];

    const sortedCharacters = [...characters].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    const [activeFilter, setActiveFilter] = useState('todos');
    const availableFilters = [...new Set(characters.flatMap((character) => character.filters ?? []))];
    const sortedFilters = [...availableFilters].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const filteredCharacters = sortedCharacters.filter(
        (character) => activeFilter === 'todos' || character.filters?.includes(activeFilter)
    );

    return (
        <>
            <StandartP />
            <div className='charactersBody'>
                <aside className='sidebar'>
                    <h2>Conteúdo</h2>
                    <div className='contentLinks'>
                        <ul>
                            {sortedCharacters.map((character) => (
                                <li key={character.id}>
                                    <a href={`#${character.id}`}>{character.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
                <div className="charactersMain">
                    <div className='charactersFilters'>
                        <div className="filterButtons" aria-label="Filtrar personagens">
                            <button
                                type="button"
                                className={`filterButton ${activeFilter === 'todos' ? 'active' : ''}`}
                                aria-pressed={activeFilter === 'todos'}
                                onClick={() => setActiveFilter("todos")}
                            >
                                Todos
                            </button>
                            {sortedFilters.map((filter) => (
                                <button
                                    key={filter}
                                    type="button"
                                    className={`filterButton ${activeFilter === filter ? 'active' : ''}`}
                                    aria-pressed={activeFilter === filter}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='gridCharacters'>
                        {filteredCharacters.map((character) => (
                            <CharactersCard key={character.id} {...character} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default CharactersP;