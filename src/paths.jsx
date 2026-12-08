import './App.css'
import StandartP from './standartP.jsx'
import { useState, useEffect } from 'react';
//import react items
import sunnyWakeUp from './assets/rotasImg/Omori_wakeup_day_gif.webp'
import omoriTitle from './assets/rotasImg/Omori_Title_Screen_Normal.webp'
import mariAndSunny from './assets/rotasImg/MariandSunnyrecital2.webp'
import sunnySmile from './assets/rotasImg/Sunny_Smile.webp'
import badEnding from './assets/rotasImg/Bad_Ending_29.webp'
import basilDeath from './assets/rotasImg/Basil_Death_29.webp'
import abandonEnding from './assets/rotasImg/Abandon_Ending.webp'
import knifeEnding from './assets/rotasImg/Knife_Ending.webp'
import sunnyStab from './assets/rotasImg/Sunny_Stab_29.webp'
//import images

// tipo: 'Rota' ou 'Final' (usado nos filtros e na etiqueta do cartão)
// aviso: true mostra o aviso de conteúdo sensível dentro da janela
const listarotas = [
    { id: 'sunny-route', tipo: 'Rota', nome: 'Rota do Sunny', imagem: sunnyWakeUp, aviso: false,
        resumo: 'O caminho principal do jogo: Sunny abre a porta para Kel e decide encarar a realidade antes da mudança.',
        descricao: [
            'Se Sunny abrir a porta para Kel no Terceiro dia e no Segundo dia, ele segue para a Rota do Sunny, chamada de Rota Verdadeira no guia oficial e nos dados do jogo. A história gira em torno de Sunny encarando a realidade depois de quatro anos como hikikomori, antes de se mudar em quatro dias.',
            'Quase tudo acontece na Cidade de Faraway. Sunny se reconecta com os velhos amigos enquanto tenta descobrir a verdade sobre a morte de Mari, que separou o grupo no passado. A narrativa se afasta do Headspace e foca na tentativa de Sunny de seguir em frente.',
            'Os finais são obtidos ao lutar com Basil no quarto dele, depois de acordar na Casa do Basil. Os dois desmaiam e são levados ao hospital, onde Sunny enfrenta Omori no White Space pelo controle de sua mente.',
            'A luta contra Omori não pode ser vencida. Depois que Omori vence Sunny, uma tela de fim de jogo única permite escolher continuar, mas só ao alcançar a quinta fase da batalha. Perder antes disso reinicia a luta do começo.',
        ] },
    { id: 'omori-route', tipo: 'Rota', nome: 'Rota do Omori', imagem: omoriTitle, aviso: false,
        resumo: 'A rota alternativa, aberta ao ignorar as batidas de Kel: Sunny se isola e o Headspace ganha mais conteúdo.',
        descricao: [
            'Ao ignorar a batida de Kel no Terceiro dia e mandar Sunny de volta para a cama, o jogo entra na Rota do Omori, também chamada de Rota Neutra ou Rota Hikikomori. Os segmentos da Cidade de Faraway são substituídos por tarefas da Lista de Tarefas, e Sunny se recusa a sair de casa.',
            'Ele ainda enfrenta seus medos, com alucinações mais abruptas, como Something in the Walls e Something in the Water. No Headspace, Omori chega à Igreja de Something e salva o Basil de lá, enquanto Sunny é forçado a lutar com o Estranho, até que Omori assume o controle.',
            'No último dia, o Headspace reconstruído pode ser explorado livremente, com novas missões, inimigos e equipamentos. A Montanha Snowglobe e O Abismo são exclusivos dessa rota, e vencer os três Somethings baseados em fobias abre o Black Space 2.',
            'Para concluir a rota, é preciso se esfaquear no White Space. Só os Finais Neutros estão disponíveis aqui.',
        ] },
    { id: 'good-end', tipo: 'Final', nome: 'Final Bom', imagem: mariAndSunny, aviso: false,
        resumo: 'Sunny toca o dueto com Mari, Omori cede o controle e Sunny enfim se prepara para contar a verdade.',
        descricao: [
            'Se o jogador continuar depois de perder para Omori, a luta segue, mas a única opção de Sunny é tocar. Ele toca o dueto com Mari, planejado para o recital do dia em que ela morreu. Depois da apresentação, Omori cede o controle da mente de Sunny e desaparece.',
            'Sunny acorda no hospital e chora, antes de se levantar num quarto cercado por flores dadas pelos moradores. Ao sair, vê aparições das versões dos amigos no Headspace e do Estranho de Basil indo em direções opostas.',
            'Seguir os amigos leva a um caminho sem saída, com uma porta pela qual Sunny se recusa a passar. Seguir o Estranho leva ao quarto de hospital de Basil, onde os amigos esperam. Sunny fica na porta, finalmente pronto para contar a verdade. Os créditos rolam sobre a paisagem que passa pela janela do carro de Sunny.',
        ] },
    { id: 'secret-end', tipo: 'Final', nome: 'Final Secreto', imagem: sunnySmile, aviso: false,
        resumo: 'Uma cena extra depois dos créditos do Final Bom: Sunny e Basil se libertam de seus Somethings.',
        descricao: [
            'Se o jogador regou as plantas de Basil no Segundo dia, no Headspace, uma cutscene extra é adicionada depois dos créditos do Final Bom. Basil desperta e encontra Sunny olhando para ele.',
            'Os dois se encaram e sorriem enquanto seus Somethings desaparecem. Mesmo com a reação dos outros, o fardo que carregaram por quatro anos foi retirado, e ambos estão prontos para seguir em frente.',
        ] },
    { id: 'bad-end', tipo: 'Final', nome: 'Final Ruim', imagem: badEnding, aviso: true,
        resumo: 'Sunny desiste da luta contra Omori e Omori assume o controle, incapaz de aceitar a verdade.',
        descricao: [
            'Se o jogador escolher não tentar de novo ou não continuar depois de perder para Omori, Omori ganha o controle da mente de Sunny. Ele acorda no White Space outra vez e, ao entrar no Quarto do vizinho para encontrar os amigos, todos parecem estranhamente silenciosos.',
            'Em vez de sair para o Headspace e viver outra aventura, Omori se vê no corpo de Sunny, na sacada do hospital. Incapaz de aceitar a verdade, a única opção é pular, e Sunny cai do prédio até sua suposta morte enquanto os créditos tocam.',
        ] },
    { id: 'neutral-end', tipo: 'Final', nome: 'Finais Neutros', imagem: basilDeath, aviso: true,
        resumo: 'Os finais em que Sunny deixa o Basil para trás. São os únicos finais da Rota do Omori.',
        descricao: [
            'Na Rota do Sunny, os Finais Neutros só são obtidos ao escolher deixar Basil para trás depois que Sunny acorda na casa dele. Ao dormir, Sunny entra no White Space como Omori. A porta para o Quarto do vizinho não aparece, e a única forma de sair é se esfaqueando. Basil sempre morre nos finais neutros.',
            'Embora não afete os finais, se Sunny voltar a dormir na casa de Basil, ele desperta de novo e encontra os amigos e Polly no corredor, perturbados pelo suicídio de Basil.',
            'A única opção depois disso é voltar para casa. Se Sunny já viu o corpo de Basil, uma versão ferida de Sunny aparece no topo das escadas, e o quarto de Sunny tem uma marca preta sobre a cama. Na Rota do Omori isso também acontece quando Sunny sai da sala do piano à noite, no Último dia. O resto do jogo depende de Sunny pegar ou não uma faca na cozinha antes de dormir.',
            'Esses são os únicos finais acessíveis da Rota do Omori.',
        ] },
    { id: 'abandon-end', tipo: 'Final', nome: 'Final do Abandono', imagem: abandonEnding, aviso: true,
        resumo: 'Sunny continua dormindo, deixa Faraway e os amigos ficam sem respostas.',
        descricao: [
            'Na Rota do Sunny, se Sunny escolher continuar dormindo na cama, a cena de introdução do White Space se repete. Omori aparece como sempre, mas não há porta para o Headspace nem lâmpada. Tudo o que Omori pode fazer é se esfaquear para acordar Sunny, o que leva ao Dia da Mudança, com Sunny pronto para deixar a Cidade de Faraway.',
            'Nas duas rotas, depois de sair de casa, Sunny encontra a mãe no carro dela enquanto Something o segue, deixando os amigos perturbados para trás, sem respostas. A tela escurece enquanto sirenes tocam sobre os créditos.',
        ] },
    { id: 'knife-end-sunny', tipo: 'Final', nome: 'Final da Faca (Rota do Sunny)', imagem: knifeEnding, aviso: true,
        resumo: 'Variante da Rota do Sunny: depende de ter pego a faca na cozinha antes de dormir.',
        descricao: [
            'O Final da Faca é aquele em que Sunny comete suicídio ao se esfaquear. Há duas variantes, dependendo da rota.',
            'Na Rota do Sunny, se Sunny pegar a faca na bancada da cozinha antes de ir dormir, usar a opção Esfaquear no White Space como Omori faz os efeitos atingirem o corpo físico de Sunny.',
            'O telefone de Sunny toca sem parar enquanto ele está caído no chão, com uma faca no peito. A tela escurece enquanto um telefone toca sobre os créditos.',
        ] },
    { id: 'knife-end-omori', tipo: 'Final', nome: 'Final da Faca (Rota do Omori)', imagem: sunnyStab, aviso: true,
        resumo: 'Variante da Rota do Omori: pode ocorrer no último dia ou no Dia da Mudança.',
        descricao: [
            'Durante o Último dia e o Dia da Mudança, uma variante do final pode ocorrer se Sunny escolher se esfaquear, em qualquer momento dentro de casa, ao acordar. Ela leva à mesma tela escura, com a diferença de que os olhos de Something enchem a tela enquanto o telefone toca ao fundo.',
            'Esse final fica inacessível se Sunny abriu a porta para Kel no Terceiro dia mas decidiu ignorá-lo no Segundo dia, porque Kel confisca a Faca de Bife no dia anterior.',
        ] },
];

const filtros = [
    { id: 'todos', label: 'Todos' },
    { id: 'Rota', label: 'Rotas' },
    { id: 'Final', label: 'Finais' },
];

function RotaCard({ rota, aoClicar }) {
    return (
        <div className="itemLocation" role="button" tabIndex={0}
            onClick={() => aoClicar(rota)}
            onKeyDown={(e) => { if (e.key === 'Enter') aoClicar(rota); }}>
            <div className="locationThumbBox">
                <img src={rota.imagem} alt={rota.nome} />
            </div>
            <div className="itemLocationContent">
                <div className="locationHeaderRow">
                    <h2>{rota.nome}</h2>
                    <span className="locationWorldBadge">{rota.tipo}</span>
                </div>
                <p>{rota.resumo}</p>
                <span className="locationClickHint">Clique para ler mais →</span>
            </div>
        </div>
    );
}

function JanelaDetalhes({ rota, aoFechar }) {
    useEffect(() => {
        if (!rota) return;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') aoFechar();
        };
        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [rota, aoFechar]);
    if (!rota) return null;
    return (
        <div className="windowBackdrop" onClick={aoFechar}>
            <div className="locationModalWindow" onClick={(e) => e.stopPropagation()}>
                <button className="windowCloseBtn" onClick={aoFechar} title="Fechar">✕</button>
                <div className="locationModalBanner">
                    <img src={rota.imagem} alt={rota.nome} />
                    <div className="locationModalTitleOverlay">
                        <span className="windowBadge">{rota.tipo}</span>
                        <h2>{rota.nome}</h2>
                    </div>
                </div>
                <div className="locationModalBody">
                    {rota.aviso && (
                        <p className="pathNotice">Aviso de conteúdo: este trecho descreve cenas de suicídio presentes no jogo.</p>
                    )}
                    {rota.descricao.map((paragrafo, index) => (<p key={index}>{paragrafo}</p>))}
                </div>
            </div>
        </div>
    );
}

function PathsP() {
    const [rotaSelecionada, setRotaSelecionada] = useState(null);
    const [filtroAtivo, setFiltroAtivo] = useState('todos');
    const rotasFiltradas = listarotas.filter((rota) => filtroAtivo === 'todos' || rota.tipo === filtroAtivo);
    return (
        <>
            <StandartP />
            <div className="itemsFilters">
                {filtros.map((filtro) => (
                    <button key={filtro.id} type="button"
                        className={`filterButton ${filtroAtivo === filtro.id ? 'active' : ''}`}
                        aria-pressed={filtroAtivo === filtro.id}
                        onClick={() => setFiltroAtivo(filtro.id)}>
                        {filtro.label}
                    </button>
                ))}
            </div>
            <section className="gridLocations" aria-label="Rotas e finais">
                {rotasFiltradas.map((rota) => (<RotaCard key={rota.id} rota={rota} aoClicar={setRotaSelecionada} />))}
            </section>
            <JanelaDetalhes rota={rotaSelecionada} aoFechar={() => setRotaSelecionada(null)} />
        </>
    )
}
export default PathsP   