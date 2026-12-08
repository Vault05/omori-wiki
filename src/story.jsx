
import StandartP from './standartP.jsx';
const A = ({ children }) => <span className='storyAccentItem'>{children}</span>;
//import standart
//import images
import './App.css';
//import css
function StoryBody() {
    return(
        <main className='storyBody'>
            <aside className='sidebar'>
                <h2>Conteúdo</h2>
                <div className='contentLinks'>
                    <ul>
                        <li><a href='#visaoGeral'>Visão Geral</a></li>
                        <li>
                            <a href='#rotaSunny'>Rota do Sunny</a>
                            <ul>
                                <li><a href='#sunnyGoodEnd'>Final bom</a></li>
                                <li><a href='#sunnySecretEnd'>Final secreto</a></li>
                                <li><a href='#sunnyBadEnd'>Final ruim</a></li>
                            </ul>
                        </li>
                        <li>
                            <a href='#rotaOmori'>Rota do Omori</a>
                            <ul>
                                <li><a href='#finaisNeutros'>Finais neutros</a></li>
                                <li><a href='#finalAbandono'>Final do abandono</a></li>
                                <li><a href='#finalFaca'>Final da faca</a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </aside>
            <div className='storyMain'>
                <div className='storySpoilerWarning'>
                    <div className='warningImg'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#e64045" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                            <path d="M12 9v4"/>
                            <path d="M12 17h.01"/>
                        </svg>
                    </div>
                    <div className='warningContent'>
                        <div className='warningContentHeader'><h3>AVISO DE SPOILERS!</h3></div>
                        <div className='warningContentBody'><p>Esta sessão está repleta de spoilers, pois aborda toda a história do jogo, focando mais na narrativa do que na jogativa. Caso você não tenha concluído o jogo ou queira jogar, não é recomendado acessar esta página e quaisquer outras que contenham aviso sobre possíveis spoilers, de modo que sua experiência permaneça agradável. A página também descreve cenas de suicídio presentes nos finais do jogo</p></div>
                    </div>
                </div>
                <div className='sectionStoryHeader' id='visaoGeral'>
                    <h2>Visão Geral</h2>
                </div>
                <section className='storyContentSection'>
                    <p>O enredo do jogo se dividirá em duas "rotas" quando <span className='storyAccentItem'>Sunny</span> acordar na manhã do <span className='storyAccentItem'>Terceiro dia (THREE DAYS LEFT)</span> após concluir o <span className='storyAccentItem'>Prólogo</span>. <span className='storyAccentItem'>Kel</span> baterá na porta, pedindo que você passeie com ele. A rota tomada depende de como você responder às batidas: atender à porta ou ignorá-la.</p>
                    <p>A ROTA DO SUNNY é o caminho principal do jogo. A rota toma efeito ao atender as batidas de <span className='storyAccentItem'>Kel</span> na porta na casa de <span className='storyAccentItem'>Sunny</span> e participar nos segmentos da <span className='storyAccentItem'>Cidade de Faraway</span>. Em termos de conteúdo, a <span className='storyAccentItem'>Cidade de Faraway</span> pode ser explorada e essa rota também fornecerá uma resolução adequada à história. Todos os finais podem ser conquistados nessa rota, com pequenas variações em cada um dependendo de escolhas menores.</p>
                    <p>A <span className='storyAccentItem'>"Rota do Omori"</span> é a rota alternativa onde <span className='storyAccentItem'>Sunny</span> decide não atender as batidas de <span className='storyAccentItem'>Kel</span>, se isolando mais do que antes. Em vez disso, ele fará as tarefas dadas pela sua mãe enquanto continua a lidar com <span className='storyAccentItem'>SOMETHING</span>. Essa rota expande notavelmente o conteúdo do <span className='storyAccentItem'>Mundo dos Sonhos (HEADSPACE)</span>, mas não oferece uma resolução adequada à história pois SUNNY não consegue explorar a <span className='storyAccentItem'>Cidade de Faraway</span> e se reconectar com os velhos amigos.</p>
                </section>
                <div className='sectionStoryHeader' id='rotaSunny'>
                    <h2>Rota do Sunny</h2>
                </div>
                <section className='storyContentSection'>
                    <p>Se <span className='storyAccentItem'>Sunny</span> esoclher abrir a porta para <span className='storyAccentItem'>Kel</span> durante ambos <span className='storyAccentItem'>Terceiro dia</span> e <span className='storyAccentItem'>Segundo dia</span>, ele será levado para a <span className='storyAccentItem'>Rota do Sunny</span>, também conhecida como a <span className='storyAccentItem'>"Rota Verdadeira"</span> no guia de estratégia oficial e nos dados do jogo. Nessa rota, a história gira em torno de <span className='storyAccentItem'>Sunny</span> decidindo encarar a realidade após passar quatro anos como um <span className='storyAccentItem'>Hikikomori</span>, antes de se mudar em quatro dias. A maior parte da história toma lugar na <span className='storyAccentItem'>Cidade de Faraway</span>.</p>
                    <p>Junto disso, ele se reconecta com seus velhos amigos enquanto tenta descobrir a verdade por trás da morte de <span className='storyAccentItem'>Mari</span>, que fez com que o grupo se separasse no passado. Note que quando o jogador estiver nessa rota, a história se afastará dos segmentos do <span className='storyAccentItem'>Mundo dos Sonhos</span> e se tornará mais focada na jornada de <span className='storyAccentItem'>Sunny</span> tentando seguir em frente.</p>
                    <p>Os finais da <span className='storyAccentItem'>Rota do Sunny</span> podem ser obtidos ao lutar com <span className='storyAccentItem'>Basil</span> em seu quarto após acordar na <span className='storyAccentItem'>Casa do Basil</span>. Depois da briga entre <span className='storyAccentItem'>Sunny</span> e <span className='storyAccentItem'>Basil</span>, os dois desmaiam e são levados ao hospital. Inconsciente, <span className='storyAccentItem'>Sunny</span> encontra <span className='storyAccentItem'>Omori</span> no <span className='storyAccentItem'>White Space</span> e batalha com ele pelo controle uma última vez. É impossível vencer a luta contra <span className='storyAccentItem'>Omori</span>. Porém, depois que <span className='storyAccentItem'>Omori</span> supera <span className='storyAccentItem'>Sunny</span>, isso resultará numa tela de fim de jogo única onde o jogador pode escolher continuar ou não continuar, somente ao alcançar a quinta fase da batalha. Perder antes desse ponto pedirá para você tentar de novo, reiniciando a luta do começo.</p>
                    <div className='storyTextAppend'><div className='sectionStoryHeader' id='sunnyGoodEnd'>
                        <h3>FINAL BOM</h3>
                    </div>
                    <section className='storyContentSection'>
                        <p>Se o jogador escolher continuar após perder para <span className='storyAccentItem'>Omori</span>, a luta com ele continuará, mas a única opção de <span className='storyAccentItem'>Sunny</span> será tocar. Isso permite que <span className='storyAccentItem'>Sunny</span> toque seu dueto com <span className='storyAccentItem'>Mari</span>, que estava planejado para ser tocado no recital no dia em que ela morreu. Após a performance, <span className='storyAccentItem'>Omori</span> cede o controle da mente de <span className='storyAccentItem'>Sunny</span> e desaparece.</p>
                        <p>Seguir os amigos leva a um caminho sem saída com uma porta pela qual <span className='storyAccentItem'>Sunny</span> se recusa a passar. Seguir o <span className='storyAccentItem'>Estranho</span> leva ao quarto de hospital do <span className='storyAccentItem'>Basil</span>, onde os amigos de <span className='storyAccentItem'>Sunny</span> esperam. <span className='storyAccentItem'>Sunny</span> fica na porta diante de <span className='storyAccentItem'>Basil</span> e seus amigos, finalmente pronto para contar a verdade. Os créditos aparecem enquanto uma paisagem passa pela janela do carro de <span className='storyAccentItem'>Sunny</span>.</p>
                        <p><span className='storyAccentItem'>Sunny</span> acorda no hospital e começa a chorar, antes de se levantar num quarto cercado por várias flores dadas pelos cidadãos. Sair do quarto mostra a <span className='storyAccentItem'>Sunny</span> aparições das variantes de seus amigos no <span className='storyAccentItem'>Mundo dos Sonhos</span> e do <span className='storyAccentItem'>Estranho</span> de <span className='storyAccentItem'>Basil</span> indo em direções opostas.</p>
                    </section>
                    <div className='sectionStoryHeader' id='sunnySecretEnd'>
                        <h3>FINAL SECRETO</h3>
                    </div>
                    <section className='storyContentSection'>
                        <p>Se o jogador regou as plantas de <span className='storyAccentItem'>Basil</span> durante <span className='storyAccentItem'>Segundo dias</span> no <span className='storyAccentItem'>Mundo dos Sonhos</span>, uma cutscene extra é adicionada após os créditos do <span className='storyAccentItem'>Final Bom</span>. <span className='storyAccentItem'>Basil</span> desperta e encontra <span className='storyAccentItem'>Sunny</span> olhando para ele.</p>
                        <p>Os dois se encaram e sorriem enquanto seus <span className='storyAccentItem'>"SOMETHINGs"</span> desaparecem, mostrando que, apesar de como os outros reagiram, o fardo que eles carregaram por quatro anos foi retirado e ambos estão prontos para seguir em frente.</p>
                    </section>
                    <div className='sectionStoryHeader' id='sunnyBadEnd'>
                        <h3>FINAL RUIM</h3>
                    </div>
                    <section className='storyContentSection'>
                        <p>Se o jogador escolher não tentar de novo ou continuar após perder para <span className='storyAccentItem'>Omori</span>, ele ganhará o controle sobre a mente de <span className='storyAccentItem'>Sunny</span>. Dali, <span className='storyAccentItem'>Omori</span> acorda no <span className='storyAccentItem'>White Space</span> novamente. Quando ele entra no <span className='storyAccentItem'>Quarto do vizinho</span> para se reunir com os amigos, todos parecem estranhamente silenciosos. Porém, ao invés de sair para o <span className='storyAccentItem'>Mundo dos Sonhos</span> para outra aventura, <span className='storyAccentItem'>Omori</span> encontra-se no corpo de <span className='storyAccentItem'>Sunny</span>, na sacada do hospital. Incapaz de aceitar a verdade, a única opção é pular, levando <span className='storyAccentItem'>Sunny</span> a cair do prédio até sua suposta morte enquanto os créditos tocam.</p>
                    </section></div>
                </section>
                                <div className='sectionStoryHeader' id='rotaOmori'>
                    <h2>Rota do Omori</h2>
                </div>
                <section className='storyContentSection'>
                    <p>A <A>Rota do Omori</A>, também conhecida como <A>"Rota Neutra"</A> no guia de estratégia oficial e nos dados do jogo, ou <A>Rota Hikikomori</A>, é um caminho alternativo destrancado ao recusar os convites de <A>Kel</A> no mundo real. Ignore a batida na porta e mande <A>Sunny</A> de volta para a cama. Ele cochilará, avançando parcialmente o dia, e os segmentos da <A>Cidade de Faraway</A> a partir daqui serão substituídos por Sunny cumprindo as tarefas da <A>Lista de Tarefas</A> para avançar o enredo. Ele se recusará a sair de casa daqui em diante.</p>
                    <p><A>Sunny</A> ainda encara e supera seus medos, embora as alucinações se manifestem de forma mais abrupta do que na <A>Rota do Sunny</A>. Ele desmaia e é levado ao confronto com <A>Something in the Walls</A> no <A>Terceiro dia</A> e, no dia seguinte, toma um banho, adormece e se submerge na água para confrontar <A>Something in the Water</A>. Os segmentos do <A>Mundo dos Sonhos</A> não são diferentes da Rota do Sunny até o <A>Segundo dia</A>. <A>Kel</A> é quem recebe <A>Omori</A> no píer e o guia até o <A>Last Resort</A> no lugar de <A>Mari</A>, e a viagem ao <A>Poço Profundo</A> é bem mais curta, já que Omori não segue o espírito de Mari.</p>
                    <p>Quando <A>Omori</A> chega à <A>Igreja de Something</A>, no fim do <A>Black Space</A>, ele salva o <A>Basil</A> do Mundo dos Sonhos, enquanto o <A>Estranho</A> o repreende por evitar a verdade mais uma vez. <A>Sunny</A> é puxado ao Black Space e forçado a lutar com o Estranho. Depois de uma batalha fútil, Sunny é consumido pelo desespero e luta para subir pelo <A>Red Space</A>, onde Omori desce de seu trono e "salva" Sunny de sua angústia. O Estranho desiste, e Omori agarra Basil antes de os dois escaparem com a ajuda de uma <A>Mão</A>. Eles sobem para fora do Black Space até o <A>Quarto do vizinho</A>, e Omori vai dormir para reiniciar sua aventura.</p>
                    <p><A>Omori</A> assume o controle de <A>Sunny</A> quando começa o último dia, passando pelas últimas tarefas antes do <A>Dia da Mudança</A> enquanto é atormentado em silêncio por <A>Something</A>. Ao começar o <A>Último dia (ONE DAY LEFT)</A> no Mundo dos Sonhos reconstruído, Omori se reúne com os amigos. Eles repetem o diálogo do início do jogo, e Omori vai ao <A>Parquinho da Floresta</A>, agora vazio, para cumprimentar Mari e Basil. Dessa vez, Basil permanece na toalha de piquenique de Mari, a salvo de descobrir o Black Space de novo.</p>
                    <p>A partir daqui, o Mundo dos Sonhos inteiro pode ser explorado livremente. Áreas podem ser revisitadas em busca de novas coisas para fazer, novas missões secundárias, novos inimigos e novos equipamentos para o grupo. A <A>Montanha Snowglobe</A> e <A>O Abismo</A> são exclusivos dessa rota e, ao conquistar os três Somethings baseados em fobias, Omori pode explorar o <A>Black Space 2</A>.</p>
                    <p>Para concluir a rota, <A>ESFAQUEIE</A>-se no <A>White Space</A> para despertar na casa de Sunny. Você pode voltar para a cama e escolher dormir até o Dia da Mudança. Somente os <A>Finais Neutros</A> estão disponíveis aqui.</p>
                    <div className='storyTextAppend'>
                        <p className='pathNotice'>Aviso de conteúdo: as seções a seguir descrevem cenas de suicídio presentes no jogo.</p>
                        <div className='sectionStoryHeader' id='finaisNeutros'>
                            <h3>FINAIS NEUTROS</h3>
                        </div>
                        <section className='storyContentSection'>
                            <p>Na <A>Rota do Sunny</A>, os Finais Neutros só são obtidos ao escolher deixar <A>Basil</A> para trás depois que <A>Sunny</A> acorda na casa dele. Ao dormir, Sunny entra no <A>White Space</A> como <A>Omori</A>. A porta para o Quarto do vizinho não aparece, e a única forma de sair do White Space é se esfaqueando. Basil sempre morre nos finais neutros.</p>
                            <p>Embora não afete os finais, se Sunny voltar a dormir na casa de Basil, ele desperta de novo e encontra os amigos e <A>Polly</A> no corredor, perturbados pelo suicídio de Basil. Abrir a porta do quarto de Basil revela o corpo dele encostado na parede, com um grande buraco no abdômen representado por <A>Something</A>.</p>
                            <p>A única opção é voltar para casa. Se Sunny já viu o corpo de Basil, uma versão ensanguentada e mutilada de Sunny fica no topo das escadas, e entrar no quarto de Sunny revela uma marca preta sobre a cama. Na <A>Rota do Omori</A>, isso também acontece quando Sunny sai da sala do piano à noite, durante o Último dia. O resto do jogo depende de Sunny pegar ou não uma faca na cozinha antes de dormir.</p>
                            <p>Esses são os únicos finais acessíveis da Rota do Omori.</p>
                        </section>
                        <div className='sectionStoryHeader' id='finalAbandono'>
                            <h3>FINAL DO ABANDONO</h3>
                        </div>
                        <section className='storyContentSection'>
                            <p>Na Rota do Sunny, se Sunny escolher continuar dormindo na cama, a cena de introdução do White Space se repete. Omori aparece como sempre, mas não há porta para o Mundo dos Sonhos nem lâmpada. Tudo o que Omori pode fazer é se esfaquear para acordar Sunny. Isso leva ao segmento do Dia da Mudança, em que Sunny acorda pronto para deixar a Cidade de Faraway.</p>
                            <p>Nas duas rotas, depois de sair de casa, Sunny encontra a mãe no carro dela enquanto Something o segue, deixando os amigos perturbados para trás, sem respostas. A tela escurece enquanto sirenes tocam sobre os créditos.</p>
                        </section>
                        <div className='sectionStoryHeader' id='finalFaca'>
                            <h3>FINAL DA FACA</h3>
                        </div>
                        <section className='storyContentSection'>
                            <p>O <A>Final da Faca</A> é aquele em que Sunny comete suicídio ao se esfaquear. Há duas variantes, dependendo da rota tomada pelo jogador.</p>
                            <h4 className='storySubHeader'>ROTA DO SUNNY</h4>
                            <p>Se Sunny pegar a faca na bancada da cozinha antes de ir dormir, usar a opção <A>Esfaquear</A> no White Space como Omori fará os efeitos atingirem o corpo físico de Sunny. O telefone de Sunny toca sem parar enquanto ele está caído no chão, com uma faca perfurando o peito ensanguentado. A tela escurece enquanto um telefone toca sobre os créditos.</p>
                            <h4 className='storySubHeader'>ROTA DO OMORI</h4>
                            <p>Durante o Último dia e o Dia da Mudança, uma variante do final pode ocorrer se Sunny escolher se esfaquear, em qualquer momento dentro de casa, ao acordar. Isso leva à mesma tela escura de antes, com a diferença de que os olhos de Something enchem a tela enquanto o telefone toca sem parar ao fundo. Esse final fica inacessível se Sunny abriu a porta para Kel no Terceiro dia mas decidiu ignorá-lo no Segundo dia, pois Kel confisca a <A>Faca de Bife</A> no dia anterior.</p>
                        </section>
                    </div>
                </section>
            </div>
        </main>
    )
}
function StoryP() {
    return (
        <>
            <StandartP />
            <StoryBody />
        </>
    );
}
export default StoryP;