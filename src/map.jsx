import { useState } from "react";
import StandartP from "./standartP.jsx";
import "./App.css";

import headspaceMapImg from "./assets/mapasImg/Headspace_Map.webp";
import farawayMapImg from "./assets/mapasImg/Faraway_Map.webp";

function MapP() {
    const mapsData = {
        headspace: {
            id: "headspace",
            title: "Mapa de Headspace",
            subtitle: "Explore as regiões conectadas do mundo dos sonhos de Omori.",
            image: headspaceMapImg,
            pins: [
                {
                    id: "pin-playground",
                    name: "Floresta Vasta e Playground",
                    top: "52%",
                    left: "48%",
                    region: "Centro de Headspace",
                    description: "O ponto de encontro principal de Omori, Aubrey, Kel, Hero, Mari e Basil. Conecta-se diretamente com a Casa do Basil ao sul e com a escada para Otherworld ao norte.",
                    connections: ["White Space", "Casa do Basil", "Otherworld", "Pyrefly Forest"]
                },
                {
                    id: "pin-otherworld",
                    name: "Otherworld",
                    top: "20%",
                    left: "35%",
                    region: "Acima das Nuvens",
                    description: "Planeta espacial alcançado por uma escada gigante. Lar do Capt. Spaceboy, dos Piratas Espaciais e do Junkyard.",
                    connections: ["Vast Forest", "Estação de Pluto"]
                },
                {
                    id: "pin-orange-oasis",
                    name: "Oásis Laranja",
                    top: "30%",
                    left: "72%",
                    region: "Deserto Laranja",
                    description: "Uma região desértica acessível pela estação de trem em Floresta Vasta, repleta de pirâmides, pães vivos e a Dino's Dig.",
                    connections: ["Estação de Trem (Floresta Vasta)"]
                },
                {
                    id: "pin-sweetheart-castle",
                    name: "Castelo da Sweetheart",
                    top: "68%",
                    left: "25%",
                    region: "Subterrâneo de Floresta dos Vagalumes",
                    description: "Um castelo extravagante e cor-de-rosa governado por Sweetheart, guardado por Sprout Moles.",
                    connections: ["Pyrefly Forest", "Lost Library"]
                },
                {
                    id: "pin-deep-well",
                    name: "Poço Profundo Last Resort",
                    top: "78%",
                    left: "65%",
                    region: "Profundezas do Oceano",
                    description: "O fundo do oceano de Headspace, onde fica o cassino/hotel Last Resort administrado pelo Mr. Jawsum.",
                    connections: ["Endless Highway", "Humphrey"]
                }
            ]
        },
        faraway: {
            id: "faraway",
            title: "Mapa da Cidade de Faraway",
            subtitle: "O bairro tranquilo do mundo real onde Sunny e seus amigos moram.",
            image: farawayMapImg,
            pins: [
                {
                    id: "pin-sunny-house",
                    name: "Casa do Sunny e Casa do Kel",
                    top: "60%",
                    left: "30%",
                    region: "Rua Residencial Oeste",
                    description: "As duas casas vizinhas onde Sunny, Mari, Kel e Hero cresceram. A casa de Sunny está cheia de caixas de mudança.",
                    connections: ["Faraway Park", "Casa do Basil"]
                },
                {
                    id: "pin-park",
                    name: "Faraway Park",
                    top: "45%",
                    left: "50%",
                    region: "Centro do Bairro",
                    description: "O parque central da cidade, com balanços, quadra de basquete e o ponto de encontro secreto próximo ao lago.",
                    connections: ["Faraway Plaza", "Rua Residencial"]
                },
                {
                    id: "pin-plaza",
                    name: "Faraway Plaza",
                    top: "28%",
                    left: "62%",
                    region: "Área Comercial",
                    description: "O centro comercial com a loja Hobbeez, a pizzaria Gino's Pizza, o mercado Othermart e a farmácia.",
                    connections: ["Faraway Park", "Igreja"]
                },
                {
                    id: "pin-basil-house",
                    name: "Casa do Basil",
                    top: "72%",
                    left: "68%",
                    region: "Rua Residencial Leste",
                    description: "Onde Basil mora com sua avó e Polly. Possui um jardim bem cuidado nos fundos.",
                    connections: ["Faraway Park"]
                }
            ]
        }
    };
    const [selectedWorld, setSelectedWorld] = useState("headspace");
    const [activePin, setActivePin] = useState(mapsData.headspace.pins[0]);
    const [zoom, setZoom] = useState(1);
    const currentMap = mapsData[selectedWorld];
    const handleWorldChange = (worldKey) => {
        setSelectedWorld(worldKey);
        setActivePin(mapsData[worldKey].pins[0]);
        setZoom(1);
    };
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 1));
    return (
        <>
            <StandartP />
            <main className="mapMain">
                <div className="mapHeaderSection">
                    <h1>{currentMap.title}</h1>
                    <p>{currentMap.subtitle}</p>
                    <div className="filterButtons" aria-label="Selecionar mapa do mundo">
                        <button
                            type="button"
                            className={`filterButton ${selectedWorld === "headspace" ? "active" : ""}`}
                            onClick={() => handleWorldChange("headspace")}
                        >
                            Headspace
                        </button>
                        <button
                            type="button"
                            className={`filterButton ${selectedWorld === "faraway" ? "active" : ""}`}
                            onClick={() => handleWorldChange("faraway")}
                        >
                            Faraway Town
                        </button>
                    </div>
                </div>

                <div className="mapWorkspace">
                    <div className="mapViewerCard">
                        <div className="mapToolbar">
                            <span className="mapHintText">
                                Clique nos marcadores (★) para inspecionar a região
                            </span>
                            <div className="mapZoomControls">
                                <button
                                    type="button"
                                    className="btn mapZoomBtn"
                                    onClick={handleZoomOut}
                                    disabled={zoom <= 1}
                                    title="Diminuir Zoom"
                                >
                                    -
                                </button>
                                <span className="mapZoomLevel">{Math.round(zoom * 100)}%</span>
                                <button
                                    type="button"
                                    className="btn mapZoomBtn"
                                    onClick={handleZoomIn}
                                    disabled={zoom >= 2}
                                    title="Aumentar Zoom"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="mapViewport">
                            <div
                                className="mapCanvas"
                                style={{ transform: `scale(${zoom})` }}
                            >
                                <img
                                    src={currentMap.image}
                                    alt={currentMap.title}
                                    className="mapBaseImage"
                                />

                                {currentMap.pins.map((pin) => {
                                    const isSelected = activePin?.id === pin.id;
                                    return (
                                        <button
                                            key={pin.id}
                                            type="button"
                                            className={`mapPin ${isSelected ? "active" : ""}`}
                                            style={{ top: pin.top, left: pin.left }}
                                            onClick={() => setActivePin(pin)}
                                            aria-label={pin.name}
                                        >
                                            <span className="mapPinMarker">★</span>
                                            <span className="mapPinTooltip">{pin.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <aside className="mapInfoSidebar">
                        <div className="mapDetailBox">
                            <span className="windowBadge">{activePin.region}</span>
                            <h2>{activePin.name}</h2>
                            <p className="mapDetailDesc">{activePin.description}</p>

                            {activePin.connections?.length > 0 && (
                                <div className="mapConnections">
                                    <h4>Conexões Diretas:</h4>
                                    <ul>
                                        {activePin.connections.map((conn, idx) => (
                                            <li key={idx}>{conn}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="mapLocationsListBox">
                            <h3>Pontos no Mapa</h3>
                            <ul className="mapPinList">
                                {currentMap.pins.map((pin) => (
                                    <li key={pin.id}>
                                        <button
                                            type="button"
                                            className={`mapListBtn ${activePin?.id === pin.id ? "active" : ""}`}
                                            onClick={() => setActivePin(pin)}
                                        >
                                            <span>★ {pin.name}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </main>
        </>
    );
}

export default MapP;