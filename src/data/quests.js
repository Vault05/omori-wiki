import {questImages} from './questImages.js'
export const baseQuests = [
{
  id: 'stuffed-toy',
  title: 'Stuffed Toy',
  world: 'Headspace',
  type: 'Principal',
  location: "Neighbor's Room",
  item: 'Stuffed toy',
  reward: 'Nenhum',
  description: "Durante o Prólogo, Omori visita Neighbor's Room e encontra Aubrey, Kel e Hero. Ao falar com Aubrey, ela pede ajuda para achar seu Stuffed Toy, que Kel escondeu dentro de uma melancia à esquerda da sala. Basta interagir com a melancia para pegar o item e devolvê-lo a Aubrey para concluir a missão obrigatória e avançar no jogo.",
  missable: false,
  filter: ['Headspace', 'Principal']
},

{
  id: 'basil',
  title: 'Basil',
  world: 'Headspace',
  type: 'Principal',
  location: 'Headspace',
  item: 'Nenhum',
  reward: 'Nenhum',
  description: 'Basil (originalmente chamada de Missing Grandson) é a missão principal de OMORI. Ela começa após Basil desaparecer durante uma visita à sua casa no início do jogo, servindo como a motivação central para o grupo explorar todo o Headspace.',
  missable: false,
  filter: ['Headspace', 'Principal']
},

{
  id: 'daisy-dilemma',
  title: 'Daisy dilemma',
  world: 'Headspace',
  type: 'Opcional',
  location: 'Playground, Last Resort',
  item: 'Flower Puzzle',
  reward: 'Daisy(Charm)',
  description: 'Daisy pede ajuda para encontrar um Quebra-cabeça de Flor para dar ao seu crush, Neb. Para concluir essa missão secundária, vá até o Junkyard de Otherworld, pegue o item dentro de uma lixeira no Junkyard Map 3 (logo antes do primeiro Conveyor-Bot) e devolva-o a Daisy.',
  missable: true,
  filter: ['Headspace', 'Secundária']
},

{
  id: 'trash-pick-up',
  title: 'Trash Pick-Up',
  world: 'Cidade de Faraway',
  type: 'Secundária',
  location: 'Faraway Park',
  item: 'Trash',
  reward: 'Ethereal CD',
  description: "Durante o Terceiro Dia, Sunny e Kel encontram uma Velhinha em uma barraca na parte norte do Parque de Faraway. Ao conversar com ela, Sunny recebe a tarefa de ajudar a manter Cidade de Faraway limpa, recolhendo os pedaços de Lixo espalhados pelas diferentes áreas da cidade. Os itens podem ser encontrados durante os três dias de exploração em Cidade de Faraway, com exceção do interior de Recycultist's HQ. Após reunir todo o lixo necessário, basta retornar à Velhinha para concluir a missão e receber um Cd Ethereal.",
  missable: false,
  filter: ['Faraway', 'Secundária']
},

{
  id: 'missing-shears',
  title: 'Missing Shears',
  world: 'Cidade de Faraway',
  type: 'Secundária',
  location: 'Casa de Vance e Kim',
  item: 'Garden shears',
  reward: 'House access',
  description: "Durante o Terceiro Dia, SUNNY e Kel encontram uma Senhora de Óculos Vermelho cuidando de seu jardim em Cidade de Faraway. Ao conversar com ela, a mulher pede ajuda para encontrar suas Tesouras de Jardinagem perdidas. O objeto pode ser encontrado na calçada, próximo à casa. Basta recolhê-lo e devolvê-lo à mulher para concluir a missão e receber acesso à sua residência.",
  missable: false,
  filter: ['Faraway', 'Secundária']
},

{
  id: 'medication',
  title: 'Medication',
  world: 'Cidade de Faraway',
  type: 'Secundária',
  location: 'Casa de Charlene',
  item: 'Prescription medication',
  reward: 'House access',
  description: "Durante o Terceiro Dia, Sunny e Kel encontram a Velhinha de Coque Amarelo em frente à sua residência, localizada no final de Rua Superior Direita. Ela precisa de ajuda para conseguir seus medicamentos e entrega a Sunny sua Prescription e Id Card. Vá até a farmácia dentro de Othermart, converse com o Farmacêutico e obtenha a medicação solicitada. Retorne à residência e entregue os medicamentos à senhora para concluir a missão e receber acesso à casa.",
  missable: false,
  filter: ['Faraway', 'Secundária']
},

{
  id: 'company',
  title: 'Company',
  world: 'Cidade de Faraway',
  type: 'Secundária',
  location: 'Faraway Park',
  item: 'Nenhum',
  reward: 'Small sketch',
  description: "Durante o Terceiro Dia, Sunny e Kel encontram Mincy desenhando no Parque de Faraway. Ao conversar com ela, Kel percebe que a jovem artista está desanimada por não receber incentivo sobre seus desenhos. Kel a encoraja a continuar desenhando, iniciando uma missão que acompanha Mincy durante os três dias em Cidade de Faraway. É necessário encontrá-la nos diferentes locais em que aparece, tanto pela manhã quanto à tarde, e incentivá-la em cada encontro. Ao concluir todos os encontros, Mincy entrega um Pequeno Esboço de Sunny e Kel.",
  missable: true,
  filter: ['Faraway', 'Secundária']
}
]
export const quests = baseQuests.map((quest) => ({
  ...quest,
  image: questImages[quest.id] ?? null,
}))