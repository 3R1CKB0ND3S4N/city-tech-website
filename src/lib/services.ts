export type Pillar = "digital" | "ai" | "audiovisual";
export type Family = "compare" | "explore" | "execute";
export type Service = {
  id: string;
  name: string;
  pillar: Pillar;
  family: Family;
  what: string;
  benefit: string;
  example: string;
  prompt: string;
};
export const familyLabels = {
  compare: "Compare",
  explore: "Explore",
  execute: "Execute",
};
export const services: Service[] = [
  {
    id: "sites",
    name: "Sites",
    pillar: "digital",
    family: "execute",
    what: "Um endereço digital que apresenta a empresa, organiza seu conteúdo e permite agir.",
    benefit:
      "Ajuda as pessoas a entender sua oferta, encontrar informações e iniciar uma conversa.",
    example:
      "Uma empresa de arquitetura apresenta suas especialidades e conduz o visitante até um pedido de proposta.",
    prompt: "Navegue pela pequena experiência e descubra o conteúdo.",
  },
  {
    id: "landing-pages",
    name: "Landing Pages",
    pillar: "digital",
    family: "execute",
    what: "Uma página construída em torno de uma oferta e de uma ação principal.",
    benefit:
      "Conecta a mensagem de uma campanha ao próximo passo, com menos distrações no caminho.",
    example:
      "O lançamento de um curso reúne proposta, programa e inscrição em uma única jornada.",
    prompt: "Percorra a jornada até gerar um contato de demonstração.",
  },
  {
    id: "aplicativos",
    name: "Aplicativos",
    pillar: "digital",
    family: "execute",
    what: "Interfaces para realizar tarefas recorrentes no celular ou em outros dispositivos.",
    benefit:
      "Torna serviços acessíveis e dá continuidade à experiência de quem já se relaciona com o negócio.",
    example:
      "Uma escola permite consultar aulas, escolher um horário e acompanhar a reserva pelo aplicativo.",
    prompt: "Escolha uma aula e faça uma reserva de demonstração.",
  },
  {
    id: "sistemas",
    name: "Sistemas",
    pillar: "digital",
    family: "explore",
    what: "Software que organiza informações, pessoas e etapas de uma operação.",
    benefit:
      "Dá visibilidade ao trabalho e reduz a necessidade de procurar o mesmo dado em lugares diferentes.",
    example:
      "Uma equipe acompanha um pedido desde o recebimento até a entrega em módulos conectados.",
    prompt: "Siga um pedido entre os módulos da operação.",
  },
  {
    id: "ux-ui",
    name: "UX/UI",
    pillar: "digital",
    family: "compare",
    what: "Desenho da experiência de uso e da interface: caminhos, hierarquia e respostas às ações.",
    benefit:
      "Ajuda o usuário a entender o que pode fazer e concluir sua tarefa com clareza.",
    example:
      "Um formulário de contratação reorganiza os campos e destaca a ação principal para orientar o preenchimento.",
    prompt: "Compare organização, contraste e prioridade na mesma interface.",
  },
  {
    id: "agentes-de-ia",
    name: "Agentes de IA",
    pillar: "ai",
    family: "execute",
    what: "Sistemas que interpretam uma tarefa, consultam fontes e usam ferramentas dentro de um escopo definido.",
    benefit:
      "Apoia tarefas que exigem contexto, mantendo regras de operação e pontos de revisão humana.",
    example:
      "Um agente lê um novo contato, consulta o catálogo e prepara o encaminhamento para a equipe comercial.",
    prompt: "Acompanhe a consulta à fonte e o resultado do agente.",
  },
  {
    id: "automacao-de-processos",
    name: "Automação de Processos",
    pillar: "ai",
    family: "compare",
    what: "Uma sequência de ações executadas a partir de eventos e regras do negócio.",
    benefit:
      "Reduz transferências manuais de informação e mantém as etapas do processo conectadas.",
    example:
      "Um novo contato inicia a atualização do CRM, a mensagem de resposta e o lembrete de acompanhamento.",
    prompt:
      "Veja o mesmo evento em uma rotina manual e em um fluxo inteligente.",
  },
  {
    id: "integracoes-inteligentes",
    name: "Integrações Inteligentes",
    pillar: "ai",
    family: "explore",
    what: "Conexões que permitem a sistemas diferentes compartilhar informações com contexto.",
    benefit:
      "Evita ilhas de dados e faz uma atualização chegar às ferramentas que precisam dela.",
    example:
      "O interesse enviado pelo site chega ao CRM e orienta uma comunicação por e-mail.",
    prompt: "Escolha um caminho e acompanhe a informação entre sistemas.",
  },
  {
    id: "ia-sob-medida",
    name: "Soluções de IA sob medida",
    pillar: "ai",
    family: "execute",
    what: "Aplicações de inteligência artificial desenhadas para um problema, conjunto de dados e rotina específicos.",
    benefit:
      "Transforma informação dispersa em apoio útil à consulta e à tomada de decisão.",
    example:
      "Uma equipe consulta documentos comerciais e recebe uma resposta acompanhada do trecho que a sustenta.",
    prompt: "Consulte uma base fictícia e veja as fontes da resposta.",
  },
  {
    id: "institucionais",
    name: "Vídeos Institucionais",
    pillar: "audiovisual",
    family: "explore",
    what: "Narrativas audiovisuais que apresentam uma organização, suas pessoas e sua forma de trabalhar.",
    benefit:
      "Torna a proposta da empresa concreta e aproxima quem ainda não conhece sua operação.",
    example:
      "Uma indústria apresenta sua estrutura e explica como transforma conhecimento em produto.",
    prompt: "Explore como os capítulos constroem uma narrativa.",
  },
  {
    id: "produto",
    name: "Vídeos de Produto",
    pillar: "audiovisual",
    family: "explore",
    what: "Filmes que apresentam forma, materiais, detalhes e uso de um produto.",
    benefit:
      "Mostra características que uma descrição isolada não consegue demonstrar tão bem.",
    example:
      "Um lançamento destaca o acabamento, os controles e a ergonomia de um fone de ouvido.",
    prompt: "Explore material, função e desenho do produto conceitual.",
  },
  {
    id: "publicidade",
    name: "Publicidade",
    pillar: "audiovisual",
    family: "execute",
    what: "Peças audiovisuais dirigidas para comunicar uma oferta e despertar uma ação.",
    benefit:
      "Alinha mensagem, imagem e ritmo ao contexto da campanha e ao público.",
    example:
      "Uma campanha de acessórios adapta a mesma proposta para uma linguagem premium ou mais direta.",
    prompt: "Mude a direção e perceba como o ritmo altera a mensagem.",
  },
  {
    id: "conteudo-de-marca",
    name: "Conteúdo de Marca",
    pillar: "audiovisual",
    family: "explore",
    what: "Histórias e conteúdos que expressam o universo e a visão de uma marca.",
    benefit:
      "Cria familiaridade por meio de pessoas, processos e temas que fazem sentido para seu público.",
    example:
      "Uma marca de cerâmica acompanha o gesto do artesão e o cuidado em cada etapa de produção.",
    prompt: "Explore pessoas, processo, cultura e história.",
  },
  {
    id: "motion-design",
    name: "Motion Design",
    pillar: "audiovisual",
    family: "execute",
    what: "Design gráfico em movimento, combinando texto, formas, imagem e tempo.",
    benefit:
      "Dá ritmo à comunicação e torna relações ou ideias mais fáceis de acompanhar.",
    example:
      "Uma abertura animada apresenta a ideia central de um evento antes de revelar sua identidade.",
    prompt: "Dê play e acompanhe entrada, hierarquia e transição.",
  },
  {
    id: "cgi",
    name: "3D / CGI",
    pillar: "audiovisual",
    family: "explore",
    what: "Criação digital de produtos, ambientes e cenas que não precisam existir fisicamente.",
    benefit:
      "Permite apresentar conceitos antes da fabricação e construir imagens difíceis de captar.",
    example:
      "Uma luminária conceitual é apresentada por sua geometria, material e iluminação antes de ser produzida.",
    prompt: "Desmonte a imagem em geometria, malha, material e luz.",
  },
  {
    id: "vfx",
    name: "VFX",
    pillar: "audiovisual",
    family: "compare",
    what: "Composição de elementos visuais sobre imagens captadas, integrando camadas e efeitos.",
    benefit:
      "Amplia o que a filmagem comunica sem exigir que todos os elementos existam no set.",
    example:
      "Uma imagem industrial recebe uma camada gráfica para destacar o processo e guiar a atenção.",
    prompt: "Arraste a divisão para comparar a imagem e a composição.",
  },
];
export const servicesFor = (pillar: Pillar) =>
  services.filter((s) => s.pillar === pillar);
