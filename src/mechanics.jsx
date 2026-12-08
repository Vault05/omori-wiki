import { useState } from "react";
//import react items
import StandartP from "./standartP.jsx";
//import standart
import emotionGuide from './assets/Emotions_guide.webp'
import "./App.css";
//import css

/* ---------- DADOS (edite aqui para mudar o conteúdo) ---------- */
const stats = [
    { id: "heart", name: "Coração", tag: "HEART", text: "A vida de cada personagem. No Headspace, quem chega a zero vira TOAST e fica fora da luta até ser revivido; no mundo real, o amigo é simplesmente derrotado." },
    { id: "juice", name: "Suco", tag: "JUICE", text: "O equivalente ao mana. As habilidades gastam Suco, e não dá para usar uma que custe mais do que você tem. Os inimigos não pagam habilidades com Suco: nele eles só absorvem parte do dano quando estão Tristes." },
    { id: "attack", name: "Ataque", tag: "ATK", text: "Define o dano da maioria dos golpes, com poucas exceções." },
    { id: "defense", name: "Defesa", tag: "DEF", text: "Reduz o dano recebido. Algumas habilidades ignoram a Defesa do alvo." },
    { id: "speed", name: "Velocidade", tag: "SPD", text: "Define a ordem dos turnos e a chance de fugir. Em caso de empate, age primeiro o líder do grupo, depois Omori, Aubrey, Kel e Hero, e por último os inimigos." },
    { id: "luck", name: "Sorte", tag: "LUCK", text: "Cada ponto vale +1% de chance de acerto crítico. Diferente dos outros atributos, a Sorte não sobe ao subir de nível." },
    { id: "hit", name: "Precisão", tag: "HIT RATE", text: "Decide se um golpe acerta ou erra. A base dos amigos é 0% e a maioria das armas adiciona +100%, por isso as armas são essenciais." },
];

const actions = [
    { id: "attack", name: "Atacar", tag: "Ação", text: "O golpe básico com a arma equipada: dano igual a 2 × ATK − DEF, com 20% de variação. Depois de atacar, dá para disparar um FOLLOW-UP." },
    { id: "skills", name: "Habilidades", tag: "Ação", text: "Cada amigo pode equipar até 4, e GUARDAR sempre ocupa uma vaga: ele age primeiro e reduz o dano recebido em 50% por um turno, sem custo. As habilidades vêm de nível, missões e itens." },
    { id: "snacks", name: "Lanches", tag: "Ação", text: "Restauram o Coração ou o Suco de um amigo ou de todos. Alguns também revivem amigos que viraram TOAST ou dão buffs." },
    { id: "toys", name: "Brinquedos", tag: "Ação", text: "Itens de uso único que costumam causar debuffs ou emoções. Funcionam nos inimigos e, às vezes, nos amigos." },
    { id: "run", name: "Fugir", tag: "Ação", text: "A chance é 0,65 × Velocidade do grupo ÷ Velocidade dos inimigos, e cada tentativa falha soma +10%. O valor é fixo: buffs e debuffs de Velocidade não ajudam." },
    { id: "weapons", name: "Armas", tag: "Equipamento", text: "Cada personagem usa um tipo: Omori, facas; Aubrey, objetos pesados como tacos e martelos; Kel, bolas; Hero, utensílios de cozinha; Basil, a tesoura de jardim." },
    { id: "charms", name: "Amuletos", tag: "Equipamento", text: "Cada personagem carrega um. Eles aumentam atributos, dão emoções ou imunidade a elas e até mudam as recompensas da batalha." },
];

const emotionList = [
    {
        id: "happy", name: "Feliz", color: "#e3b23c",
        resume: "Deixa o personagem sortudo e veloz, mas faz ele errar mais golpes.",
        tiers: [
            { title: "HAPPY (Feliz)", effects: ["Sorte ×2", "Velocidade ×1,25", "Precisão −10"] },
            { title: "ECSTATIC (Extasiado)", effects: ["Sorte ×3", "Velocidade ×1,5", "Precisão −20"] },
            { title: "MANIC (Maníaco)", effects: ["Sorte ×4", "Velocidade ×2", "Precisão −30"] },
        ],
    },
    {
        id: "angry", name: "Bravo", color: "#e2282f",
        resume: "Aumenta muito o Ataque, mas deixa o personagem muito frágil.",
        tiers: [
            { title: "ANGRY (Bravo)", effects: ["Ataque ×1,3", "Defesa ×0,5"] },
            { title: "ENRAGED (Enfurecido)", effects: ["Ataque ×1,5", "Defesa ×0,3"] },
            { title: "FURIOUS (Furioso)", effects: ["Ataque ×2", "Defesa ×0,15"] },
        ],
    },
    {
        id: "sad", name: "Triste", color: "#4f7cf0",
        resume: "Deixa o personagem resistente e lento, e desvia parte do dano do Coração para o Suco.",
        tiers: [
            { title: "SAD (Triste)", effects: ["Defesa ×1,25", "Velocidade ×0,8", "30% do dano no Coração vai para o Suco"] },
            { title: "DEPRESSED (Deprimido)", effects: ["Defesa ×1,35", "Velocidade ×0,65", "50% do dano no Coração vai para o Suco"] },
            { title: "MISERABLE (Miserável)", effects: ["Defesa ×1,5", "Velocidade ×0,5", "100% do dano no Coração vai para o Suco"] },
        ],
    },
    {
        id: "afraid", name: "Assustado", color: "#6b4f7c",
        resume: "Não faz parte do ciclo de forças e fraquezas: o medo bloqueia as habilidades do personagem.",
        tiers: [
            { title: "AFRAID (Assustado)", effects: ["Só pode usar GUARDAR (nada de outras habilidades nem follow-ups)", "Recebe ×1,5 de dano de qualquer emoção, inclusive a própria"] },
            { title: "STRESSED OUT (Estressado)", effects: ["Só pode usar GUARDAR", "Ataque ×1,2", "Defesa ×0,9"] },
        ],
    },
];

const emotionRules = [
    "Inimigos comuns e a maioria dos chefes só chegam ao nível 1 de uma emoção. O grupo vai até o nível 2, e só OMORI e alguns chefes alcançam o nível 3.",
    "Assustado só existe no nível 1 para o grupo, e OMORI é imune a ele.",
    "No mundo real, SUNNY só pode ficar Assustado, Estressado, Bravo ou Triste. Os outros amigos seguem as regras do Mundo dos Sonhos.",
    "Aplicar de novo a mesma emoção sobe o nível dela. Toda emoção passa depois de alguns turnos e o personagem volta ao Neutro.",
];

const followUps = {
    Omori: [
        { name: "Ataque duplo", cost: "3 Energia", text: "Omori avança e ataca o alvo de novo, logo depois do golpe normal.", evolve: "Passa a somar a Sorte ao dano e, no nível 3, o golpe é repetido duas vezes." },
        { name: "Rasteira", cost: "3 Energia", text: "Omori faz o alvo tropeçar, causando dano e reduzindo a Velocidade dele.", evolve: "A queda de Velocidade vai de 1 a 3 níveis e, a partir do nível 2, o alvo também fica Triste." },
        { name: "Release Energy", cost: "10 Energia", text: "O ataque supremo do grupo. Exige todos os amigos vivos, causa dano fixo e aumenta os atributos de todos.", evolve: "O dano fixo sobe de 300 para 600 e depois 1000. O bônus de +25% nos atributos continua o mesmo." },
    ],
    Aubrey: [
        { name: "Olhar para Omori", cost: "3 Energia", text: "Aubrey chama a atenção de Omori e dá um golpe extra no alvo.", evolve: "O multiplicador do Ataque sobe a cada nível e, no nível 3, o golpe ignora a Defesa do alvo." },
        { name: "Olhar para Kel", cost: "3 Energia", text: "Aubrey e Kel se provocam e ela fica Brava.", evolve: "No nível 2, Kel também fica Bravo e o Ataque de Aubrey sobe 1 nível. No nível 3, os dois ficam Enfurecidos e o Ataque dela sobe 3 níveis." },
        { name: "Olhar para Hero", cost: "3 Energia", text: "Hero a anima: Aubrey fica Feliz e ganha Defesa.", evolve: "A Defesa sobe 1, 2 e 3 níveis. Nos níveis 2 e 3 ela também se cura e, no 3, fica Extasiada e recupera Suco." },
    ],
    Kel: [
        { name: "Passe para Omori", cost: "3 Energia", text: "Kel passa a bola para Omori. No nível 1 o efeito é fraco e Omori fica Triste.", evolve: "A partir do nível 2 vira um ataque conjunto que deixa Omori Feliz e, no nível 3, Extasiado." },
        { name: "Passe para Aubrey", cost: "3 Energia", text: "Kel passa a bola e Aubrey rebate com força, somando o Ataque dos dois.", evolve: "O dano cresce a cada nível." },
        { name: "Passe para Hero", cost: "3 Energia", text: "Hero enterra a bola em cima de todos os inimigos.", evolve: "O dano em todos cresce e, no nível 3, também reduz o Ataque dos inimigos." },
    ],
    Hero: [
        { name: "Incentivar Omori", cost: "3 Energia", text: "Hero cura um pouco de Omori e o força a fazer um ataque normal.", evolve: "A cura cresce de 15% para 25% e 40% do Coração. Nos níveis 2 e 3, também restaura Suco." },
        { name: "Incentivar Aubrey", cost: "3 Energia", text: "Hero cura um pouco de Aubrey e a força a fazer um ataque normal.", evolve: "Evolui igual ao follow-up de Omori: mais cura de Coração e Suco a cada nível." },
        { name: "Incentivar Kel", cost: "3 Energia", text: "Hero cura um pouco de Kel e o força a fazer um ataque normal.", evolve: "Evolui igual ao follow-up de Omori: mais cura de Coração e Suco a cada nível." },
    ],
    "Basil (spoiler)": [
        { name: "Desabafo", cost: "3 Energia", text: "Omori e Basil descontam a raiva: todo o grupo fica mais Bravo e um inimigo leva dano.", evolve: "" },
        { name: "Remoer", cost: "3 Energia", text: "Os dois remoem pensamentos tristes: todo o grupo fica mais Triste e recupera uma parte do Suco.", evolve: "" },
        { name: "Consolo", cost: "3 Energia", text: "Os dois se confortam: todo o grupo fica mais Feliz e recupera uma parte do Coração.", evolve: "" },
    ],
};

const buffRows = [
    { name: "Ataque +", levels: ["×1,1", "×1,25", "×1,5"] },
    { name: "Defesa +", levels: ["×1,15", "×1,3", "×1,5"] },
    { name: "Velocidade +", levels: ["×1,5", "×2", "×5"] },
    { name: "Ataque −", levels: ["×0,9", "×0,8", "×0,7"] },
    { name: "Defesa −", levels: ["×0,75", "×0,5", "×0,25"] },
    { name: "Velocidade −", levels: ["×0,8", "×0,5", "×0,25"] },
];

/* ---------- PÁGINA ---------- */
function MechanicsBody() {
    const [activeEmotion, setActiveEmotion] = useState("happy");
    const [activeCharacter, setActiveCharacter] = useState("Omori");
    const [plotArmorOpen, setPlotArmorOpen] = useState(false);

    const emotion = emotionList.find((item) => item.id === activeEmotion);
    const characterFollowUps = followUps[activeCharacter];

    return (
        <main className="storyBody">
            <aside className="sidebar">
                <h2>Conteúdo</h2>
                <div className="contentLinks">
                    <ul>
                        <li><a href="#visaoGeral">Visão Geral</a></li>
                        <li><a href="#atributos">Atributos</a></li>
                        <li><a href="#acoes">Ações em Batalha</a></li>
                        <li><a href="#emocoes">Emoções</a></li>
                        <li><a href="#energia">Energia e Follow-ups</a></li>
                        <li>
                            <a href="#calculos">Cálculos</a>
                            <ul>
                                <li><a href="#buffs">Buffs e Debuffs</a></li>
                                <li><a href="#formulas">Fórmulas</a></li>
                            </ul>
                        </li>
                        <li><a href="#plotArmor">Plot Armor</a></li>
                    </ul>
                </div>
            </aside>

            <div className="storyMain mechMain">
                <div className="storySpoilerWarning">
                    <div className="warningImg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#e64045" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                            <path d="M12 9v4" />
                            <path d="M12 17h.01" />
                        </svg>
                    </div>
                    <div className="warningContent">
                        <div className="warningContentHeader"><h3>AVISO DE SPOILERS!</h3></div>
                        <div className="warningContentBody"><p>Esta página explica as batalhas em detalhes e menciona partes avançadas do jogo, como o grupo de Basil e as emoções de Sunny no mundo real. Os trechos mais delicados ficam marcados ou atrás de botões de spoiler.</p></div>
                    </div>
                </div>

                {/* ---------- VISÃO GERAL ---------- */}
                <div className="sectionStoryHeader" id="visaoGeral"><h2>Visão Geral</h2></div>
                <section className="storyContentSection">
                    <p>O combate de Omori é um RPG de turnos clássico, no estilo dos <span className="storyAccentItem">JRPGs</span>, com duas ideias que mudam o ritmo das lutas: as <span className="storyAccentItem">Emoções</span>, estados que alteram atributos e dano, e os <span className="storyAccentItem">Follow-Ups</span>, ataques em equipe movidos por uma <span className="storyAccentItem">Energia</span> compartilhada pelo grupo.</p>
                    <p>A cada turno o jogador escolhe uma ação para cada amigo, e a <span className="storyAccentItem">Velocidade</span> decide quem age primeiro. Quando não há aviso em contrário, as regras desta página valem para o <span className="storyAccentItem">Mundo dos Sonhos (HEADSPACE)</span>. No mundo real, o combate é mais enxuto, com poucas habilidades.</p>
                </section>

                {/* ---------- ATRIBUTOS ---------- */}
                <div className="sectionStoryHeader" id="atributos"><h2>Atributos</h2></div>
                <div className="mechGrid">
                    {stats.map((stat) => (
                        <article className="mechCard" key={stat.id}>
                            <div className="mechCardHeader"><h3>{stat.name}</h3><span className="mechTag">{stat.tag}</span></div>
                            <p>{stat.text}</p>
                        </article>
                    ))}
                </div>

                {/* ---------- AÇÕES ---------- */}
                <div className="sectionStoryHeader" id="acoes"><h2>Ações em Batalha</h2></div>
                <div className="mechGrid">
                    {actions.map((action) => (
                        <article className="mechCard" key={action.id}>
                            <div className="mechCardHeader"><h3>{action.name}</h3><span className="mechTag">{action.tag}</span></div>
                            <p>{action.text}</p>
                        </article>
                    ))}
                </div>

                {/* ---------- EMOÇÕES ---------- */}
                <div className="sectionStoryHeader" id="emocoes"><h2>Emoções</h2></div>
                <section className="storyContentSection">
                    <p>Emoções são estados que dão bônus e penalidades e também definem o "elemento" do golpe. Três delas formam um ciclo de forças e fraquezas (a seta significa <span className="storyAccentItem">"é forte contra"</span>):</p>
                </section>
                <div className="emotionCycle">
                    <img src={emotionGuide} />
                </div>
                <ul className="mechList">
                    <li><b>Quem ataca em vantagem</b> causa 50% / 100% / 150% a mais de dano.</li>
                    <li><b>Quem defende em vantagem</b> recebe 20% / 35% / 50% a menos de dano.</li>
                    <li>O valor depende só do <b>nível da emoção de quem defende</b>. Exemplo: um atacante Extasiado contra um alvo Bravo causa +50% (o Bravo é nível 1). Já um atacante Bravo contra um alvo Extasiado (nível 2) causa 35% a menos.</li>
                </ul>

                <div className="filterButtons" aria-label="Escolher emoção">
                    {emotionList.map((item) => (
                        <button key={item.id} type="button"
                            className={`filterButton ${activeEmotion === item.id ? "active" : ""}`}
                            aria-pressed={activeEmotion === item.id}
                            onClick={() => setActiveEmotion(item.id)}>
                            {item.name}
                        </button>
                    ))}
                </div>
                <p className="emotionResume" style={{ "--emo-color": emotion.color }}>{emotion.resume}</p>
                <div className="tierGrid" style={{ "--emo-color": emotion.color }}>
                    {emotion.tiers.map((tier, index) => (
                        <div className="tierCard" key={tier.title}>
                            <span className="tierLevel">Nível {index + 1}</span>
                            <h4>{tier.title}</h4>
                            <ul>{tier.effects.map((effect) => (<li key={effect}>{effect}</li>))}</ul>
                        </div>
                    ))}
                </div>
                <ul className="mechList">
                    {emotionRules.map((rule) => (<li key={rule}>{rule}</li>))}
                </ul>

                {/* ---------- ENERGIA E FOLLOW-UPS ---------- */}
                <div className="sectionStoryHeader" id="energia"><h2>Energia e Follow-ups</h2></div>
                <section className="storyContentSection">
                    <p>A <span className="storyAccentItem">Energia</span> é um recurso do grupo todo. Toda batalha começa com 3, o máximo é 10, e o grupo ganha 1 sempre que um amigo é atingido. Algumas habilidades também restauram Energia.</p>
                    <p>Depois de um ataque normal, aparecem balões ao lado do personagem. Aperte a seta na direção de um amigo para disparar um <span className="storyAccentItem">Follow-Up</span>, que custa 3 de Energia (o supremo <span className="storyAccentItem">Release Energy</span> custa 10). Os follow-ups ficam mais fortes ao longo da história, em até 3 níveis.</p>
                </section>
                <div className="filterButtons" aria-label="Escolher personagem">
                    {Object.keys(followUps).map((character) => (
                        <button key={character} type="button"
                            className={`filterButton ${activeCharacter === character ? "active" : ""}`}
                            aria-pressed={activeCharacter === character}
                            onClick={() => setActiveCharacter(character)}>
                            {character}
                        </button>
                    ))}
                </div>
                <div className="mechGrid">
                    {characterFollowUps.map((followUp) => (
                        <article className="mechCard" key={followUp.name}>
                            <div className="mechCardHeader"><h3>{followUp.name}</h3><span className="mechTag">{followUp.cost}</span></div>
                            <p>{followUp.text}</p>
                            {followUp.evolve && <p className="mechEvolve">Evolução: {followUp.evolve}</p>}
                        </article>
                    ))}
                </div>

                {/* ---------- CÁLCULOS ---------- */}
                <div className="sectionStoryHeader" id="calculos"><h2>Cálculos</h2></div>
                <div className="sectionStoryHeader" id="buffs"><h3>BUFFS E DEBUFFS</h3></div>
                <section className="storyContentSection">
                    <p>Os buffs e debuffs comuns (Ataque, Defesa e Velocidade) acumulam até 3 níveis e duram 6 turnos. Aplicar de novo sobe um nível, e no nível máximo nada acontece. Um buff e um debuff do mesmo atributo podem existir juntos. Alguns buffs especiais não acumulam e duram a batalha toda: <span className="storyAccentItem">Sno-Cone</span> (×1,2 em Velocidade, Ataque, Sorte e Defesa) e <span className="storyAccentItem">Release Energy</span> (×1,25 nos mesmos atributos).</p>
                </section>
                <div className="mechTableWrap">
                    <table className="mechTable">
                        <thead><tr><th>Efeito</th><th>Nível 1</th><th>Nível 2</th><th>Nível 3</th></tr></thead>
                        <tbody>
                            {buffRows.map((row) => (
                                <tr key={row.name}>
                                    <td>{row.name}</td>
                                    {row.levels.map((value, index) => (<td key={index}>{value}</td>))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="sectionStoryHeader" id="formulas"><h3>FÓRMULAS</h3></div>
                <div className="mechFormulaBox"><b>Ataque básico</b><code>2 × ATK − DEF</code></div>
                <div className="mechFormulaBox"><b>Atributo final</b><code>base × emoção × buff × debuff × Release Energy × Sno-Cone</code></div>
                <div className="mechFormulaBox"><b>Precisão final</b><code>base + emoção + buff + debuff</code></div>
                <div className="mechFormulaBox"><b>Dano final</b><code>[(fórmula × emoção × crítico × variação) + bônus crítico] × Flex</code></div>
                <ul className="mechList">
                    <li>Os atributos são arredondados e nunca passam de 999. Um único golpe não passa de 9999 de dano.</li>
                    <li>Acerto crítico: ×1,5 no dano, mais 2 pontos somados no fim. Cada ponto de Sorte vale +1% de chance.</li>
                    <li>A maioria dos golpes tem variação de 20%, ou seja, causa entre 80% e 120% do valor calculado. Algumas habilidades têm variação diferente e o RELEASE ENERGY não tem.</li>
                    <li>O Release Energy e o Sno-Cone só valem para o grupo, nunca para os inimigos.</li>
                </ul>

                {/* ---------- PLOT ARMOR (spoiler) ---------- */}
                <div className="sectionStoryHeader" id="plotArmor"><h2>Plot Armor</h2></div>
                {plotArmorOpen && (
                    <div className="spoilerSection">
                        <p>Plot Armor é o nome interno do mecanismo que protege Omori de um golpe mortal uma vez por batalha. Quando dispara, as cores dele se invertem, o jogo avisa que ele resistiu e ele fica com 1 de Coração.</p>
                        <p>A proteção dura até o fim do turno. Depois disso, qualquer golpe que zere o Coração dele causa Game Over normalmente.</p>
                    </div>
                )}
                <div className="btnContainer">
                    <button className="btn" type="button" onClick={() => setPlotArmorOpen((open) => !open)}>
                        {plotArmorOpen ? "Ocultar Spoilers" : "Revelar Spoilers"}
                    </button>
                </div>
            </div>
        </main>
    );
}

function MechanicsP() {
    return (
        <>
            <StandartP />
            <MechanicsBody />
        </>
    );
}

export default MechanicsP;
