import './App.css';
import { useState, useEffect } from 'react';
import StandartP from './standartP.jsx';
import goodMorning from './assets/conquistasImg/goodMorning.webp';
import oyasumi from './assets/conquistasImg/oyasumi.webp';
import altF4 from './assets/conquistasImg/altF4.webp';
import awe from './assets/conquistasImg/AWEKJRLKJFLKASNFAWIJGAWEFJAWEKFJAKFAASJFKA!.webp';
import buyHighSellLow from './assets/conquistasImg/buyHighSellLow.webp';
import christmasCrusher from './assets/conquistasImg/christmasCrusher.webp';
import goodbyeSpaceBoyfriend from './assets/conquistasImg/goodbyeSpaceBoyfriend.webp';
import goodbyeWorld from './assets/conquistasImg/goodbyeWorld.webp';
import greenThumb from './assets/conquistasImg/greenThumb.webp';
import ohOHOHOHO from './assets/conquistasImg/OHOHOHOHO!!.webp';
import oneForTheRoad from './assets/conquistasImg/oneForTheRoad.webp';
import powerOfFriendship from './assets/conquistasImg/powerOfFriendship.webp';
import slimeTimelsOver from './assets/conquistasImg/slimeTimeIsOver.webp'
import soMajesticSoBeautiful from './assets/conquistasImg/soMajesticSoBeautiful.webp';
import upHigh from './assets/conquistasImg/upHigh.webp';
import whaleDone from './assets/conquistasImg/whaleDone.webp';
import whenIFlexIFellMyBest from './assets/conquistasImg/whenIFlexIFellMyBest!.webp';
import winterSympathizer from './assets/conquistasImg/winterSympathizer.webp';

function AchievementsCard({ status, difficulty, img, name, onClick }) {
    return (
        <div className={`achvsBorder ${status ? 'lockedAchvs' : difficulty}`} onClick={onClick}>
            <div className="achvsInner">
                <div className={`achvsImgWrapper ${status ? 'lockedAchvs' : difficulty}`}>
                    <img src={img} alt={name} className="achvsImg" />
                </div>
                <span className="achvsTitle">{name}</span>
            </div>
        </div>
    );
}

function AchievementCardInfo({ isOpen, onClose, achvData, children }) {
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

    if (!isOpen || !achvData) return null;
    const borderTheme = achvData.status ? 'lockedAchvs' : achvData.difficulty;

    return (
        <div className='windowBackdrop' onClick={onClose}>
            <div className={`achvCardWindow ${borderTheme}`} onClick={(e) => e.stopPropagation()}>
                <button className='windowCloseBtn' onClick={onClose} title='Fechar'>✕</button>
                <div className='windowHeader'>
                    <div className='windowImgBox'>
                        <img src={achvData.img} alt={achvData.name} className='windowImg' />
                    </div>
                    <div className='windowTitleArea'>
                        <span className='windowBadge'>{achvData.status ? 'BLOQUEADA' : 'DESBLOQUEADA'}</span>
                        <h2>{achvData.name}</h2>
                    </div>
                </div>
                <div className='windowBody'>
                    {achvData.description.map((paragrafo, index) => (<p key={index}>{paragrafo}</p>))}
                </div>
                {achvData.stats && (
                    <div className='windowStatsGrid'>
                        {achvData.stats.map((stat, index) => (
                            <div key={index} className='windowStatItem'>
                                <span className='statLabel'>{stat.label}</span>
                                <span className='statValue'>{stat.value}</span>
                            </div>
                        ))}
                    </div>
                )}
                {children && <div className='windowExtraSlot'>{children}</div>}
            </div>
        </div>
    );
}

function AchievementsP() {
    const [selectedAchv, setSelectedAchv] = useState(null);

    const achv = [
        {
            id: 'good-morning',
            name: 'Good Morning!',
            status: false,
            img: goodMorning,
            difficulty: 'gold',
            description: [
                'Acorde de manhã.',
                'Conquista inicial ligada ao despertar no início do jogo.'
            ],
            stats: [
                { label: 'Categoria', value: 'História' },
                { label: 'Rota', value: 'Qualquer' },
                { label: 'Local', value: 'Quarto / Headspace' }
            ],
        },
        {
            id: 'oyasumi',
            name: 'Oyasumi',
            status: false,
            img: oyasumi,
            difficulty: 'gold',
            description: [
                'Durma após um longo dia.',
                'Baseado em história — adquirido ao dormir durante THREE DAYS LEFT.'
            ],
            stats: [
                { label: 'Categoria', value: 'História' },
                { label: 'Capítulo', value: 'Three Days Left' },
                { label: 'Tipo', value: 'Progressão' }
            ],
        },
        {
            id: 'alt-f4',
            name: 'Alt + F4',
            status: false,
            img: altF4,
            difficulty: 'silver',
            description: [
                'Derrote Janela de Download.',
                'Adquirido após derrotar Janela de Download no Ferro-Velho durante o prólogo.'
            ],
            stats: [
                { label: 'Categoria', value: 'Combate / História' },
                { label: 'Local', value: 'Ferro-Velho' },
                { label: 'Momento', value: 'Prólogo' }
            ],
        },
        {
            id: 'awe',
            name: 'AWEKJRLKJFLKASNFAWIJGAWEFJAWEKFJAKFAASJFKA!',
            status: false,
            img: awe,
            difficulty: 'black',
            description: [
                'Mate o primeiro Sous Chef.',
                'Cometa pelo menos um erro na sua primeira tentativa de assar o bolo na Cozinha Real do Castelo da Sweetheart.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Castelo da Sweetheart' },
                { label: 'Requisito', value: 'Errar na 1ª tentativa' }
            ],
        },
        {
            id: 'buy-high-sell-low',
            name: 'Compre caro, venda barato',
            status: false,
            img: buyHighSellLow,
            difficulty: 'bronze',
            description: [
                'Derrote o Sr. Jawsum.',
                'Baseado em história — adquirido ao derrotar o Sr. Jawsum no Last Resort durante o Segundo Dia.'
            ],
            stats: [
                { label: 'Categoria', value: 'História' },
                { label: 'Local', value: 'Last Resort' },
                { label: 'Momento', value: 'Segundo Dia' }
            ],
        },
        {
            id: 'christmas-crusher',
            name: 'Esmagador do Natal',
            status: false,
            img: christmasCrusher,
            difficulty: 'silver',
            description: [
                'Estrague o Natal.',
                'Use OMORI para derrubar a árvore de Natal na Aldeia Sprout Mole.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Aldeia Sprout Mole' },
                { label: 'Ação', value: 'Cortar árvore de Natal' }
            ],
        },
        {
            id: 'goodbye-space-boyfriend',
            name: 'Adeus Space Boyfriend',
            status: false,
            img: goodbyeSpaceBoyfriend,
            difficulty: 'silver',
            description: [
                'Encerre o conflito com o Space Boyfriend na trama principal.',
                'Conquista associada ao avanço da história no espaço/Otherworld.'
            ],
            stats: [
                { label: 'Categoria', value: 'História' },
                { label: 'Mundo', value: 'Headspace' },
                { label: 'Tipo', value: 'Chefe / Enredo' }
            ],
        },
        {
            id: 'goodbye-world',
            name: 'Tem algo atrás de você...',
            status: false,
            img: goodbyeWorld,
            difficulty: 'gold',
            description: [
                'Alcance o outro final.',
                'Escolha não salvar BASIL na Rota Verdadeira ou jogue a Rota Hikikomori até o fim — adquirido ao entrar no carro da MÃE.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra / Final' },
                { label: 'Gamerscore', value: '60' },
                { label: 'Condição', value: 'Entrar no carro da Mãe' }
            ],
        },
        {
            id: 'green-thumb',
            name: 'Dedo Verde',
            status: false,
            img: greenThumb,
            difficulty: 'bronze',
            description: [
                'Regue uma planta para que ela volte à vida no jardim de BASIL.',
                'Após se encontrar no Headspace pela segunda vez, pegue regadores e use em uma planta murcha.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Jardim de Basil' },
                { label: 'Troféu / GS', value: 'N/D' }
            ],
        },
        {
            id: 'ohohohoho',
            name: 'Todo mundo é crítico.',
            status: false,
            img: ohOHOHOHO,
            difficulty: 'silver',
            description: [
                'Assista a todos os filmes na "sala do trono" da Sweetheart.',
                'Vá ao Cinema Real no Castelo da Sweetheart (corredor inferior esquerdo) e assista a todos os 11 filmes.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Castelo da Sweetheart' },
                { label: 'Requisito', value: '11 filmes' }
            ],
        },
        {
            id: 'one-for-the-road',
            name: 'A moeda do futuro...',
            status: false,
            img: oneForTheRoad,
            difficulty: 'silver',
            description: [
                'Troque CLAMS por CLEMS.',
                'Fale com o Mole Suspeito perto da entrada do Last Resort após derrotar o Sr. Jawsum e Pluto (Expandido), tendo feito a missão C.A.M.A.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Last Resort' },
                { label: 'Pré-requisito', value: 'Missão C.A.M.A.' }
            ],
        },
        {
            id: 'power-of-friendship',
            name: 'Como esperado dos profissionais!',
            status: false,
            img: powerOfFriendship,
            difficulty: 'silver',
            description: [
                'Treine perfeitamente o coral Sprout Mole.',
                'Atire tomates nos Moles Cantores como KEL e termine com (acordados × 2 + sonolentos) >= 20.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Minigame', value: 'Coral Sprout Mole' },
                { label: 'Pontuação mín.', value: '20 pts' }
            ],
        },
        {
            id: 'slime-time-is-over',
            name: 'Reciclagem é um conceito.',
            status: false,
            img: slimeTimelsOver,
            difficulty: 'bronze',
            description: [
                'Consiga todos os prêmios da Máquina de Reciclagem.',
                'Entregue 50 peças de Lixo para a Máquina de Reciclagem no Otherworld.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Otherworld' },
                { label: 'Gamerscore', value: '5' }
            ],
        },
        {
            id: 'so-majestic-so-beautiful',
            name: 'Tão majestoso... tão belo...',
            status: false,
            img: soMajesticSoBeautiful,
            difficulty: 'silver',
            description: [
                'Voe o Certificado de Cabeçada no Campo de Tábuas.',
                'Durante o Prólogo, complete a missão Bola Perdida da Berly antes de entrar no Otherworld.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Campo de Tábuas' },
                { label: 'Momento', value: 'Prólogo' }
            ],
        },
        {
            id: 'up-high',
            name: 'O Escolhido',
            status: false,
            img: upHigh,
            difficulty: 'bronze',
            description: [
                'Vire a válvula para a direita na Cidade Chuvosa.',
                'Complete a missão Pare a Chuva na Cidade Chuvosa.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Cidade Chuvosa' },
                { label: 'Missão', value: 'Pare a Chuva' }
            ],
        },
        {
            id: 'whale-done',
            name: 'Não tem ninguém aqui além de nós, as galinhas.',
            status: false,
            img: whaleDone,
            difficulty: 'silver',
            description: [
                'Derrote a Galinha? no topo do Dino\'s Dig.',
                'Pegue e derrote a Galinha? no quarto andar do Dino\'s Dig.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: "Dino's Dig (4º andar)" },
                { label: 'Alvo', value: 'Galinha?' }
            ],
        },
        {
            id: 'when-i-flex-i-feel-my-best',
            name: 'Esperança e Vigor!',
            status: false,
            img: whenIFlexIFellMyBest,
            difficulty: 'silver',
            description: [
                'Complete a missão do Orange Joe.',
                'Conclua a missão A Convicção de Orange Joe.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Missão', value: 'A Convicção de Orange Joe' },
                { label: 'Tipo', value: 'Secundária' }
            ],
        },
        {
            id: 'winter-sympathizer',
            name: 'Simpatizante do Inverno',
            status: false,
            img: winterSympathizer,
            difficulty: 'bronze',
            description: [
                'Escolha o Mole do Inverno.',
                'Selecione "SIM" quando o Mole do Inverno na Aldeia Sprout Mole perguntar se o inverno é a sua estação favorita.'
            ],
            stats: [
                { label: 'Categoria', value: 'Neutra' },
                { label: 'Local', value: 'Aldeia Sprout Mole' },
                { label: 'Aviso', value: 'Bloqueia outras estações no save' }
            ],
        },
    ];

    return (
        <>
            <StandartP />
            <main className='achievementsMain'>
                <section className='contentAchievements'>
                    <div className='gridAchievements'>
                        {achv.map((item) => (
                            <AchievementsCard
                                key={item.id}
                                {...item}
                                onClick={() => setSelectedAchv(item)}
                            />
                        ))}
                    </div>
                </section>
            </main>
            <AchievementCardInfo
                isOpen={Boolean(selectedAchv)}
                onClose={() => setSelectedAchv(null)}
                achvData={selectedAchv}
            />
        </>
    );
}

export default AchievementsP;