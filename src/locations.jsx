import { useState, useEffect } from "react";
import StandartP from './standartP.jsx';
import './App.css';
import whiteSpaceImg from './assets/locaisImg/White_Space.webp';
import vastForestImg from './assets/locaisImg/Vast_Forest.webp';
import farawayTownImg from './assets/locaisImg/Faraway_Town.webp';
import otherworldImg from './assets/locaisImg/Otherworld.webp';
import neighborsRoom from './assets/locaisImg/neighborsRoom.webp';
import Junkyard from './assets/locaisImg/Junkyard.webp';
function LocationCard({ location, onSelect }) {
    const { id, name, world, shortDesc, image, filters = [] } = location;
    const filterClasses = filters.map((f) => `filter-${f}`).join(" ");
    return (
        <div className={`itemLocation ${filterClasses}`} id={id} onClick={() => onSelect(location)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(location); } }}>
            <div className="locationThumbBox">
                <img src={image} alt={name} />
            </div>
            <article className="itemLocationContent">
                <div className="locationHeaderRow">
                    <h2>{name}</h2>
                    <span className="locationWorldBadge">{world}</span>
                </div>
                <p>{shortDesc}</p>
                <span className="locationClickHint">Clique para explorar a área &rarr;</span>
            </article>
        </div>
    );
}
function LocationDetailModal({ location, onClose }) {
    const [spoilersVisible, setSpoilersVisible] = useState(false);
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);
    if (!location) return null;
    return (
        <div className="windowBackdrop" onClick={onClose}>
            <div className="locationModalWindow" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="windowCloseBtn" onClick={onClose} aria-label="Fechar detalhes do local">X</button>
                <div className="locationModalBanner">
                    <img src={location.image} alt={location.name} />
                    <div className="locationModalTitleOverlay">
                        <span className="windowBadge">{location.world}</span>
                        <h2>{location.name}</h2>
                    </div>
                </div>
                <div className="windowStatsGrid locationStatsGrid">
                    <div className="windowStatItem">
                        <span className="statLabel">Trilha Sonora (OST)</span>
                        <span className="statValue">{location.ost || "Desconhecida"}</span>
                    </div>
                    <div className="windowStatItem">
                        <span className="statLabel">Sub-áreas</span>
                        <span className="statValue">
                            {location.subAreas?.length > 0 ? location.subAreas.join(", ") : "Nenhuma"}
                        </span>
                    </div>
                    <div className="windowStatItem">
                        <span className="statLabel">Personagens / Chefes</span>
                        <span className="statValue">
                            {location.notableCharacters?.length > 0 ? location.notableCharacters.join(", ") : "Vários"}
                        </span>
                    </div>
                </div>
                <div className="locationModalBody">
                    <h3>Sobre o Local</h3>
                    {location.fullDescription.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                    {location.curiosities?.length > 0 && (
                        <div className="locationCuriosities">
                            <h4>Curiosidades & Detalhes</h4>
                            <ul>
                                {location.curiosities.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {location.spoilers?.length > 0 && (
                        <div className="locationSpoilerWrapper">
                            <div className="btnContainer">
                                <button
                                    className="btn"
                                    type="button"
                                    onClick={() => setSpoilersVisible((prev) => !prev)}
                                >
                                    {spoilersVisible ? 'Ocultar Spoilers' : 'Revelar Spoilers'}
                                </button>
                            </div>
                            {spoilersVisible && (
                                <div className="spoilerSection locationModalSpoiler">
                                    {location.spoilers.map((text, idx) => (
                                        <p key={idx}>{text}</p>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function LocationsP() {
    const locations = [
        {
            id: "whiteSpace",
            name: "White Space",
            world: "White Space",
            filters: ["headspace", "principal"],
            shortDesc: "Uma sala branca e vazia onde OMORI vive desde que se lembra. Possui apenas uma lâmpada negra pendurada no teto.",
            image: whiteSpaceImg,
            ost: "002 - WHITE SPACE",
            subAreas: ["Porta Branca"],
            notableCharacters: ["Omori", "Mewo"],
            fullDescription: [
                "WHITE SPACE é o ponto de partida de Omori. É uma dimensão infinita completamente branca, desprovida de paredes visíveis, onde apenas um pequeno tapete delimita os objetos pessoais de Omori: um notebook, um lenço de papel, um caderno de desenhos e seu gato preto, Mewo.",
                "No centro do espaço paira uma lâmpada preta que emite escuridão em vez de luz. Ao atravessar a Porta Branca, Omori entra no mundo colorido de Headspace."
            ],
            curiosities: [
                "Interagir com o caderno de desenhos revela ilustrações perturbadoras feitas por Omori.",
                "A faca brilhante aparece no chão logo no início da aventura para permitir que você avance."
            ],
            spoilers: [
                "White Space foi criado por Sunny como um mecanismo de defesa para reprimir a verdade sobre o incidente com Mari e isolar-se do mundo real."
            ]
        },
        {
            id: "vastForest",
            name: "Floresta Vasta",
            world: "Headspace",
            filters: ["headspace"],
            shortDesc: "Uma floresta vibrante de árvores roxas e trilhas acolhedoras que conecta o Playground à casa de Basil.",
            image: vastForestImg,
            ost: "012 - Trees...",
            subAreas: ["Playground", "Casa do Basil", "Pinwheel Forest"],
            notableCharacters: ["Mari", "Basil", "Aubrey", "Kel", "Hero"],
            fullDescription: [
                "A Floresta Vasta é a primeira grande área explorável de Headspace. Com uma paleta marcada por tons de roxo, azul e rosa pastel, a floresta serve como o quintal de aventuras para Omori e seus amigos.",
                "É aqui que fica o Playground, onde Mari sempre prepara piqueniques para salvar o progresso e restaurar as energias do grupo."
            ],
            curiosities: [
                "Os inimigos iniciais como Forest Bunny e Sprout Mole habitam esta região.",
                "Há diversos caminhos secretos escondidos atrás das árvores."
            ]
        },
        {
            id: "otherworld",
            name: "Otherworld",
            world: "Headspace",
            filters: ["headspace", 'principal'],
            shortDesc: "Um planeta surreal acessível por uma escada gigante nas nuvens, repleto de alienígenas, piratas espaciais e ferro-velho.",
            image: otherworldImg,
            ost: "031 - Stardust Diving",
            subAreas: ["Otherworld Campsite", "Junkyard", "Frozen Lake"],
            notableCharacters: ["Capt. Spaceboy", "Pluto", "Space Ex-Boyfriend"],
            fullDescription: [
                "Otherworld é uma região temática espacial localizada acima das nuvens de Vast Forest. O céu é tomado por estrelas, planetas flutuantes e uma atmosfera nostálgica de ficção científica retrô.",
                "A área gira em torno do acampamento dos Piratas Espaciais e do lixão mecânico (Junkyard), onde o grupo busca recuperar a fita especial do Capt. Spaceboy."
            ],
            curiosities: [
                "É possível viajar rapidamente entre regiões usando a Linha de Pluto após derrotá-lo."
            ]
        },
        {
            id: "farawayTown",
            name: "Cidade de Faraway",
            world: "Real World",
            filters: ["faraway", "principal"],
            shortDesc: "A cidade tranquila do mundo real onde Sunny e seus amigos cresceram. Muito mudou nos últimos quatro anos.",
            image: farawayTownImg,
            ost: "059 - See You Tomorrow",
            subAreas: ["Faraway Park", "Hobbeez", "Gino's Pizza", "Igreja"],
            notableCharacters: ["SUNNY", "KEL", "AUBREY", "HERO", "BASIL"],
            fullDescription: [
                "A Cidade de Faraway é o cenário do mundo real em Omori. Diferente das cores vibrantes e mágicas de Headspace, a cidade possui um visual realista, melancólico e banhado pela luz do dia.",
                "Ao sair de casa após anos isolado, Sunny reencontra Kel e descobre que o antigo grupo de amigos seguiu caminhos muito diferentes."
            ],
            curiosities: [
                "Você pode realizar vários trabalhos de meio período (como entregar pizzas ou tutelar alunos) para ganhar dinheiro na cidade."
            ],
            spoilers: [
                "Sunny está prestes a se mudar de Faraway Town em apenas três dias, tornando esta a última chance de reconciliar o grupo."
            ]
        },
        {
            id: "junkyard",
            name: "Junkyard",
            world: "Headspace",
            filters: ["headspace"],
            shortDesc: "Um enorme depósito de lixo tecnológico localizado em OTHERWORLD, repleto de sucata, aparelhos eletrônicos abandonados, esteiras transportadoras e objetos descartados.",
            image: Junkyard,
            ost: "Stardust Diving",
            subAreas: ["Conveyor Belt Area", "Trash Containers", "Hidden Couch Area", "Junkyard Entrance"],
            notableCharacters: ["Omori", "Aubrey", "Kel", "Hero", "Rosa", "Glasses Ghost", "Conveyor-Bot"],
            fullDescription: [
                "Junkyard é uma região localizada nos arredores de Otherworld, utilizada como depósito para objetos descartados pelos habitantes da região espacial.",
                "O ambiente é formado por grandes pilhas de lixo, contêineres, equipamentos eletrônicos antigos, móveis abandonados e estruturas industriais.",
                "Diversos caminhos da região são formados por esteiras transportadoras que precisam ser ativadas para permitir a passagem do grupo.",
                "Durante a missão principal, OMORI e seus amigos procuram a fita musical de Sweetheart, que foi descartada por Space Boyfriend.",
                "A exploração exige que o grupo atravesse diferentes setores do depósito, resolva pequenos desafios e enfrente criaturas construídas a partir de objetos tecnológicos."

                ],
            curiosities: [
                "A sala funciona como um ponto de descanso e recuperação para o grupo.",
                "O ambiente muda conforme o progresso da história.",
                "É possível encontrar interações diferentes com os personagens dependendo do momento da aventura."
            ],
            spoilers: [
                "Neighbor's Room faz parte do mundo imaginário construído por Sunny, assim como o restante de Headspace.",
                "A representação dos amigos nesse ambiente não corresponde completamente às suas personalidades e situações no mundo real.",
            ]
        },
        {
            id: "neighborsRoom",
            name: "Neighbor's Room",
            world: "Headspace",
            filters: ["headspace"],
            shortDesc: "Um pequeno espaço aconchegante onde Omori e seus amigos se encontram antes de explorar Headspace. É o ponto central de descanso e interação do grupo.",
            image: neighborsRoom,
            ost: "001 - Title",
            subAreas: ["White Space", "Porta para Vast Forest"],
            notableCharacters: ["Omori", "Aubrey", "Kel", "Hero", "Basil"],
            fullDescription: [
                "neighbor's Room é uma pequena sala localizada em Headspace, utilizada como ponto de encontro para Omori e seus amigos. O ambiente possui um sofá, televisão, objetos decorativos e uma porta que permite acessar o restante do mundo.",
                "É um dos principais pontos de referência da aventura, pois permite que o jogador reúna o grupo, interaja com seus integrantes e retorne após explorar diferentes regiões.",
                "A sala também representa a versão idealizada da amizade entre os personagens, mantendo todos juntos em um ambiente seguro e familiar."

                ],
            curiosities: [
                "A sala funciona como um ponto de descanso e recuperação para o grupo.",
                "O ambiente muda conforme o progresso da história.",
                "É possível encontrar interações diferentes com os personagens dependendo do momento da aventura."
            ],
            spoilers: [
                "Neighbor's Room faz parte do mundo imaginário construído por Sunny, assim como o restante de Headspace.",
                "A representação dos amigos nesse ambiente não corresponde completamente às suas personalidades e situações no mundo real.",
            ]
        }
    ];

    const sortedLocations = [...locations].sort((a, b) =>a.name.localeCompare(b.name, "pt-BR"));
    const [activeFilter, setActiveFilter] = useState("todos");
    const [selectedLocation, setSelectedLocation] = useState(null);
    const availableFilters = [ ...new Set(locations.flatMap((loc) => loc.filters ?? [])) ];
    const filteredLocations = sortedLocations.filter((loc) => activeFilter === "todos" || loc.filters?.includes(activeFilter));
    return (
        <>
            <StandartP />
            <div className="charactersBody">
                <aside className='sidebar'>
                    <h2>Conteúdo</h2>
                    <div className='contentLinks'>
                        <ul>
                            {sortedLocations.map((loc) => (
                                <li key={loc.id}>
                                    <a href={`#${loc.id}`}>{loc.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
                <div className="charactersMain">
                    <div className="charactersFilters">
                        <div className="filterButtons" aria-label="Filtrar locais">
                            <button
                                type="button"
                                className={`filterButton ${activeFilter === "todos" ? "active" : ""}`}
                                aria-pressed={activeFilter === "todos"}
                                onClick={() => setActiveFilter("todos")}
                            >
                                Todos
                            </button>
                            {availableFilters.map((filter) => (
                                <button
                                    key={filter}
                                    type="button"
                                    className={`filterButton ${activeFilter === filter ? "active" : ""}`}
                                    aria-pressed={activeFilter === filter}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="gridLocations">
                        {filteredLocations.map((loc) => (
                            <LocationCard
                                key={loc.id}
                                location={loc}
                                onSelect={(clickedLoc) => setSelectedLocation(clickedLoc)}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <LocationDetailModal
                location={selectedLocation}
                onClose={() => setSelectedLocation(null)} 
            />
        </>
    );
}
export default LocationsP;