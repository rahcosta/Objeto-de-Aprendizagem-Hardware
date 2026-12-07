export const DEFAULT_CAMERA_PRESET = {
  position: [0.18, 1.98, 5.45],
  target: [0.05, 1.05, 0.0]
};

export const SPECIAL_CAMERA_PRESETS = {
  rearIo: {
    position: [-1.45, 1.44, 2.25],
    target: [-0.22, 1.26, -0.08]
  },
  biosScreen: {
    position: [-1.18, 1.16, 2.45],
    target: [-1.42, 1.02, -0.35]
  }
};

export const HARDWARE_PARTS = [
  {
    id: 'gabinete',
    order: 1,
    pillLabel: 'GABINETE',
    name: 'Gabinete (Chassi)',
    category: 'Estrutura e Ventilação',
    whatIs:
      'É a carcaça metálica com painel lateral em vidro temperado que aloja, organiza e protege todos os componentes internos do computador.',
    purpose:
      'Além de proteger as peças contra poeira, impactos físicos e descargas eletrostáticas, o gabinete direciona o fluxo de ar (airflow) para evitar superaquecimento e fornece botões frontais/superiores (Power, Reset, USB).',
    analogy:
      'Funciona como a carroceria de um automóvel: protege o motor e os sistemas internos, organiza cada peça em suportes próprios e possui entradas de ar para resfriamento.',
    tips: [
      'A placa-mãe nunca encosta direto na chapa metálica: ela é parafusada sobre espaçadores dourados para evitar curto-circuito.',
      'No fluxo de ar (airflow) ideal, o ar frio entra pelas ventoinhas frontais e o ar quente sai por trás e pelo topo.',
      'Gabinetes modernos separam a fonte na base para melhorar a organização dos cabos e a circulação térmica.'
    ],
    interactiveAction: {
      type: 'toggleAirflow',
      label: 'Simular fluxo de ar (Airflow)'
    },
    camera: {
      position: [1.85, 1.55, 4.15],
      target: [1.10, 1.12, 0.0]
    },
    quiz: {
      question: 'Para que servem os espaçadores dourados fixados dentro do gabinete antes de instalar a placa-mãe?',
      options: [
        'Apenas para deixar a aparência interna mais colorida.',
        'Evitar que as soldas traseiras da placa-mãe toquem no metal do gabinete e causem curto-circuito.',
        'Aumentar a velocidade da memória RAM em Dual Channel.'
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Exato! Os espaçadores mantêm um pequeno vão isolado entre a placa-mãe e a chapa metálica, impedindo curtos-circuitos.',
      feedbackWrong:
        'Na verdade, sua função é elétrica e mecânica: manter a placa-mãe afastada da chapa metálica para evitar curto-circuito.'
    }
  },
  {
    id: 'placa-mae',
    order: 2,
    pillLabel: 'PLACA-MÃE',
    name: 'Placa-Mãe (Motherboard)',
    category: 'Placa de Circuito Principal',
    whatIs:
      'É uma placa de circuito impresso (PCB) multicamadas que conecta fisicamente e eletricamente o processador, as memórias, o armazenamento, a fonte e as placas de expansão.',
    purpose:
      'Permite a comunicação de dados e a distribuição controlada de energia entre todos os componentes por meio de trilhas metálicas, barramentos (como PCIe) e do chipset.',
    analogy:
      'É como o sistema nervoso combinado às rodovias de uma cidade: todas as mensagens e suprimentos passam por suas vias para ligar cada órgão ou bairro.',
    tips: [
      'Na montagem inicial, apoie a placa-mãe fora do gabinete sobre a própria caixa de papelão (superfície firme e não condutiva).',
      'O espelho traseiro reúne portas USB, rede e áudio integrados à placa.',
      'Se o computador tiver placa de vídeo dedicada, não conecte o monitor nas saídas da placa-mãe.'
    ],
    interactiveAction: {
      type: 'demoMonitorPort',
      label: 'Ver erro clássico da saída do monitor'
    },
    camera: {
      position: [0.68, 1.55, 2.38],
      target: [0.63, 1.34, -0.22]
    },
    quiz: {
      question: 'Qual é o papel principal da placa-mãe em um computador?',
      options: [
        'Armazenar arquivos permanentes como fotos e documentos.',
        'Interligar e permitir a comunicação e alimentação entre todos os outros componentes.',
        'Converter corrente alternada da tomada em corrente contínua.'
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Correto! A placa-mãe é a plataforma central que interconecta CPU, RAM, SSD, GPU e periféricos.',
      feedbackWrong:
        'Quase! Quem armazena dados é o SSD/HD e quem converte energia é a fonte; a placa-mãe interliga todos os componentes.'
    }
  },
  {
    id: 'cpu',
    order: 3,
    pillLabel: 'CPU',
    name: 'Processador (CPU)',
    category: 'Processamento Central',
    whatIs:
      'É o circuito integrado principal (Unidade Central de Processamento) responsável por buscar, decodificar e executar bilhões de instruções lógicas e aritméticas por segundo.',
    purpose:
      'Coordena o funcionamento de todos os programas e do sistema operacional, realizando cálculos, tomadas de decisão e controle de fluxo de dados.',
    analogy:
      'É o chef de cozinha (ou cérebro): lê a receita (programa), faz os cálculos e coordena o ritmo de trabalho de toda a cozinha.',
    tips: [
      'Nunca faça força para encaixar a CPU no soquete: alinhe o triângulo dourado do processador com a marcação do soquete e apenas solte.',
      'A tampa metálica superior (IHS) transfere o calor dos núcleos para o cooler com ajuda da pasta térmica.',
      'O cabo de energia específico de 8 pinos no topo da placa-mãe alimenta diretamente o circuito regulador da CPU.'
    ],
    camera: {
      position: [0.62, 1.88, 1.15],
      target: [0.56, 1.62, -0.18]
    },
    quiz: {
      question: 'O que garante que o processador está na orientação correta antes de encaixá-lo no soquete?',
      options: [
        'Empurrar com força até ouvir um estalo em qualquer direção.',
        'Alinhar a marca triangular dourada da CPU com o triângulo indicador do soquete.',
        'Encaixar primeiro a memória RAM sobre o processador.'
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Perfeito! O alinhamento pelo triângulo dourado garante encaixe perfeito sem entortar pinos ou contatos.',
      feedbackWrong:
        'Atenção: nunca force o encaixe! Alinhe sempre o triângulo dourado do processador à marcação do soquete.'
    }
  },
  {
    id: 'cooler',
    order: 4,
    pillLabel: 'COOLER',
    name: 'Cooler e Pasta Térmica',
    category: 'Refrigeração',
    whatIs:
      'É o conjunto térmico formado por base condutora, tubos de calor (heatpipes), bloco de aletas de alumínio e ventoinha acoplado sobre a CPU.',
    purpose:
      'Absorver o calor intenso gerado pelo processador durante o trabalho e dissipá-lo rapidamente no fluxo de ar interno do gabinete, evitando redução de desempenho (thermal throttling) ou desligamentos.',
    analogy:
      'É como o radiador e a ventoinha do motor de um carro: sem eles, o motor superaquece em poucos minutos.',
    tips: [
      'A pasta térmica preenche micro-imperfeições entre a CPU e o cooler: basta uma gota do tamanho de um grão de ervilha no centro.',
      'Ao parafusar o cooler, a própria pressão espalha a pasta térmica uniformemente.',
      'A ventoinha do cooler deve empurrar o ar quente em direção à ventoinha traseira de exaustão.'
    ],
    camera: {
      position: [1.32, 1.88, 1.48],
      target: [0.58, 1.62, 0.06]
    },
    quiz: {
      question: 'Por que aplicamos pasta térmica entre o processador e a base do cooler?',
      options: [
        'Para colar o processador permanentemente na placa-mãe.',
        'Para eliminar microbolhas de ar e melhorar a condução de calor até o dissipador.',
        'Para gerar energia elétrica extra para a ventoinha.'
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Isso mesmo! A pasta térmica conduz calor muito melhor que o ar retido nas microimperfeições metálicas.',
      feedbackWrong:
        'A pasta não serve como cola nem gera energia: ela otimiza a transferência de calor entre a CPU e o cooler.'
    }
  },
  {
    id: 'ram',
    order: 5,
    pillLabel: 'MEMÓRIA RAM',
    name: 'Memória RAM',
    category: 'Memória Volátil de Alta Velocidade',
    whatIs:
      'É a memória de trabalho temporária do computador (Random Access Memory), muito mais rápida que HDs ou SSDs, porém volátil — apaga os dados ao desligar a energia.',
    purpose:
      'Guardar temporariamente o sistema operacional, os programas abertos e os dados que a CPU precisa acessar instantaneamente a cada fração de segundo.',
    analogy:
      'É a mesa ou bancada de trabalho do chef: quanto maior e mais organizada, mais ingredientes ficam à mão sem precisar ir até a despensa (SSD).',
    tips: [
      'Na maioria das placas com 4 slots, instale dois pentes nos slots 2 e 4 para ativar o modo Dual Channel (o dobro de largura de caminho de dados até a CPU).',
      'Após montar o PC, ative o perfil XMP ou EXPO na BIOS para que a RAM opere na frequência máxima anunciada.',
      'Nunca confunda RAM com armazenamento: fechar o arquivo sem salvar perde o que estava apenas na RAM.'
    ],
    interactiveAction: {
      type: 'showBiosXmp',
      label: 'Ver ativação XMP / EXPO na BIOS'
    },
    camera: {
      position: [1.56, 2.02, 1.38],
      target: [1.18, 1.60, -0.10]
    },
    quiz: {
      question: 'Qual é a vantagem de instalar dois módulos de RAM nos slots 2 e 4 da placa-mãe?',
      options: [
        'Ativar o Dual Channel, dobrando os caminhos paralelos de comunicação com a CPU.',
        'Transformar a memória RAM em armazenamento permanente que não apaga ao desligar.',
        'Reduzir a necessidade de usar fonte de alimentação.'
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Acertou! O Dual Channel permite transferência paralela em dois canais simultâneos, aumentando a largura de banda.',
      feedbackWrong:
        'A memória RAM continua sendo volátil; usar os slots alternados (2 e 4) ativa o Dual Channel para dobrar a largura de banda.'
    }
  },
  {
    id: 'ssd',
    order: 6,
    pillLabel: 'SSD M.2',
    name: 'SSD M.2 (NVMe)',
    category: 'Armazenamento Não Volátil',
    whatIs:
      'É uma unidade de estado sólido compacta conectada diretamente na placa-mãe via barramento PCI Express, baseada em memória flash sem partes móveis.',
    purpose:
      'Armazenar permanentemente o sistema operacional, aplicativos, jogos e arquivos do usuário, mantendo tudo salvo mesmo quando o computador é desligado da tomada.',
    analogy:
      'É a despensa ou arquivo permanente: guarda tudo por tempo indeterminado e, por ser um SSD M.2, funciona como uma esteira expressa até a bancada (RAM).',
    tips: [
      'Diferente da RAM vertical, o SSD M.2 é inserido inclinado (~30°) no conector e depois abaixado até ficar paralelo à placa.',
      'Um pequeno parafuso na ponta oposta mantém o módulo firme na placa-mãe.',
      'Por se conectar perto da CPU via PCIe, alcança velocidades muito superiores às de HDs mecânicos tradicionais.'
    ],
    camera: {
      position: [0.68, 1.46, 1.06],
      target: [0.62, 1.29, -0.20]
    },
    quiz: {
      question: 'Qual a principal diferença entre o SSD M.2 e a memória RAM?',
      options: [
        'O SSD é mais rápido que a RAM e perde os dados ao desligar.',
        'O SSD guarda dados permanentemente (não volátil), enquanto a RAM é temporária e volátil.',
        'Não há diferença: os dois servem apenas para gerar gráficos 3D.'
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Exato! O SSD mantém arquivos e o sistema salvos sem energia, enquanto a RAM guarda dados em uso imediato.',
      feedbackWrong:
        'Na verdade, o SSD é armazenamento permanente (não volátil), ao contrário da RAM, que perde os dados ao desligar.'
    }
  },
  {
    id: 'gpu',
    order: 7,
    pillLabel: 'PLACA DE VÍDEO',
    name: 'Placa de Vídeo (GPU)',
    category: 'Processamento Gráfico e Paralelo',
    whatIs:
      'É uma placa de expansão dedicada que contém um processador gráfico especializado (GPU), memória de vídeo própria (VRAM) e sistema de refrigeração com múltiplas ventoinhas.',
    purpose:
      'Calcular e renderizar imagens, vídeos, jogos 3D, interfaces gráficas e aceleração paralela (como edição de vídeo e Inteligência Artificial), enviando o sinal visual ao monitor.',
    analogy:
      'É um estúdio especializado de ilustração trabalhando em equipe: enquanto a CPU faz tarefas variadas em sequência, a GPU desenha milhões de pixels ao mesmo tempo.',
    tips: [
      'Deve ser instalada no slot PCIe x16 mais próximo da CPU para obter a largura de banda máxima.',
      'Placas potentes exigem alimentação direta da fonte pelo cabo PCIe dedicado.',
      'Erro clássico: conecte o cabo do monitor diretamente nas saídas da placa de vídeo — nunca na placa-mãe!'
    ],
    interactiveAction: {
      type: 'demoMonitorPort',
      label: 'Testar conexão do cabo do monitor'
    },
    camera: {
      position: [1.32, 0.72, 1.88],
      target: [0.72, 1.08, 0.02]
    },
    quiz: {
      question: 'Ao montar um computador com placa de vídeo dedicada, onde devemos ligar o cabo do monitor?',
      options: [
        'Na saída de vídeo superior da placa-mãe, junto às portas USB.',
        'Diretamente nas portas de vídeo da própria placa de vídeo.',
        'Na grade inferior da fonte de alimentação.'
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Isso! Ligar o monitor na placa de vídeo garante que ela gere e envie a imagem diretamente para a tela.',
      feedbackWrong:
        'Cuidado com o erro clássico: se ligar na placa-mãe, o PC não aproveitará a placa de vídeo dedicada (ou nem dará imagem).'
    }
  },
  {
    id: 'fonte',
    order: 8,
    pillLabel: 'FONTE',
    name: 'Fonte de Alimentação (PSU)',
    category: 'Alimentação Elétrica',
    whatIs:
      'É o componente responsável por converter a energia alternada (AC, 110V/220V) da tomada em tensões contínuas reguladas (+12V, +5V, +3,3V) seguras para a eletrônica do PC.',
    purpose:
      'Fornecer energia estável, filtrada e protegida contra oscilações e curtos para a placa-mãe, processador, placa de vídeo, unidades de armazenamento e ventoinhas.',
    analogy:
      'É a subestação e reguladora de energia do prédio: transforma a alta tensão da rua em energia segura na medida exata de cada aparelho.',
    tips: [
      'Vai na base do gabinete com sua ventoinha voltada para baixo (para a grade de entrada de ar fresco externa).',
      'Dois cabos são essenciais na placa-mãe: o conector largo de 24 pinos (lateral direita) e o de 8 pinos para a CPU (topo esquerdo).',
      'Placas de vídeo dedicadas também recebem energia extra por cabos PCIe vindos da fonte.'
    ],
    camera: {
      position: [0.95, 0.78, 2.15],
      target: [0.42, 0.44, 0.02]
    },
    quiz: {
      question: 'Para qual lado deve ficar voltada a ventoinha da fonte quando instalada na base do gabinete?',
      options: [
        'Para baixo, voltada à grade de ventilação inferior para puxar ar fresco externo.',
        'Para dentro do gabinete, soprando ar quente diretamente na placa de vídeo.',
        'Voltada contra uma parede fechada sem aberturas.'
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Correto! Voltada para a grade inferior, a fonte puxa ar frio de fora e o expulsa pela sua própria traseira sem aquecer o interior.',
      feedbackWrong:
        'O ideal é posicionar a ventoinha voltada para a grade inferior do gabinete, garantindo entrada de ar fresco exclusiva para a fonte.'
    }
  }
];

export const PARTS_BY_ID = Object.fromEntries(HARDWARE_PARTS.map((p) => [p.id, p]));
