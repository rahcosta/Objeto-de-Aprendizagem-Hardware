# Hardware 3D — Objeto de Aprendizagem Interativo

> **Acesse o projeto online:** [Hardware 3D — Objeto de Aprendizagem Interativo](https://objeto-de-aprendizagem-hardware.vercel.app/)

Recurso educacional digital interativo em **3D (Three.js)** desenvolvido para apoiar aulas de **Arquitetura e Montagem de Computadores no Ensino Médio**. O estudante ou professor pode girar o computador em 360°, clicar diretamente sobre os componentes internos ou em suas etiquetas e explorar o que é cada peça, para que serve, boas práticas de montagem e verificações rápidas de aprendizagem.

O projeto foi elaborado conforme a fundamentação teórica e metodológica do livro [Objetos de Aprendizagem: Volume 2 — Metodologia de Desenvolvimento](./teoria/objetos-de-aprendizagem-v2.pdf) (BRAGA, 2015), presente na pasta [`teoria/`](./teoria/), aplicando na prática o ciclo de vida e os atributos de qualidade e reúso da **Metodologia INTERA** (*Inteligência em Tecnologias Educacionais e Recursos Acessíveis*).

---

## Objetivos de Aprendizagem

- **Identificar** espacialmente os **8 componentes essenciais** de um computador pessoal dentro do gabinete;
- **Compreender** a função individual e a interdependência entre processamento, memória volátil, armazenamento permanente, placa-mãe, processamento gráfico, alimentação elétrica e refrigeração;
- **Reconhecer** cuidados práticos de montagem e **evitar erros comuns** (como forçar o processador no soquete, instalar memórias fora do *Dual Channel* ou conectar o monitor na saída de vídeo incorreta);
- **Verificar** a compreensão dos conceitos por meio de perguntas rápidas com retorno imediato em cada componente.

---

## Fundamentação Teórica e Aplicação no Projeto

Este Objeto de Aprendizagem foi concebido e desenvolvido com base na teoria apresentada no livro disponível em [`teoria/objetos-de-aprendizagem-v2.pdf`](./teoria/objetos-de-aprendizagem-v2.pdf):

> BRAGA, Juliana Cristina (Org.). **Objetos de Aprendizagem: Volume 2 — Metodologia de Desenvolvimento**. Santo André: Editora da UFABC, 2015. 163 p. (Coleção INTERA). ISBN 978-85-68576-04-5.

A obra adota a definição de David Wiley (2000) — segundo a qual um **Objeto de Aprendizagem (OA)** é *qualquer recurso digital que possa ser reutilizado para apoiar a aprendizagem* — e propõe a **Metodologia INTERA**, articulando o **Design Instrucional** (inspirado no modelo ADDIE) aos processos da **Engenharia de Software** (inspirados no RUP, SWEBOK e PMBOK).

### O que foi aprendido na teoria do livro e aplicado ao projeto

1. **Equilíbrio Técnico-Pedagógico e Aprendizagem Ativa (Cap. 1 — Processos e Metodologias):**
   - **Aprendizado teórico:** O livro demonstra que recursos focados apenas na tecnologia falham na intencionalidade didática, enquanto abordagens puramente instrucionais negligenciam usabilidade, testes e reúso. Além disso, alerta que um OA não deve servir apenas para *"ilustrar"* uma aula de forma passiva, mas sim **promover aprendizagem efetiva**.
   - **Aplicação no projeto:** Cada recurso técnico 3D do *Hardware 3D* (transições suaves de câmera, elevação automática do cooler, animações de *Dual Channel*, *Airflow*, tela de BIOS e conexão de vídeo) foi subordinado a objetivos educacionais explícitos e à exploração ativa pelo estudante.

2. **Contextualização Pedagógica antes da Codificação (Cap. 2 — Contextualização):**
   - **Aprendizado teórico:** O desenvolvimento de um novo OA deve iniciar pela análise dos contextos de *orientação*, *aprendizagem* e *transferência* (Filatro, 2009), identificando problema pedagógico, perfil e conhecimentos prévios do público-alvo, necessidades de acessibilidade, possibilidades de reúso e cenários de aplicação (presencial ou a distância).
   - **Aplicação no projeto:** O OA foi contextualizado para o **Ensino Médio e cursos técnicos**, respondendo à dificuldade real de escolas que não dispõem de peças físicas suficientes para desmontagem em laboratório ou enfrentam risco de dano aos equipamentos. A linguagem objetiva, o cenário diurno acolhedor (que reduz fadiga visual em projetores) e o acesso via navegador permitem uso tanto em aulas expositivas dialogadas quanto no estudo autônomo.

3. **Engenharia de Requisitos em Três Dimensões (Cap. 3 — Requisitos de um OA):**
   - **Aprendizado teórico:** A Metodologia INTERA estrutura os requisitos em três frentes integradas — **didático-pedagógicos** (conteúdo, estratégias, autonomia e aprendizagem significativa ancorada nos conhecimentos prévios do aluno), **funcionais** (ações e interações do sistema) e **não funcionais** (confiabilidade, usabilidade, acessibilidade, reusabilidade, desempenho, portabilidade, disponibilidade, ajuda/documentação, design de interface e direitos autorais).
   - **Aplicação no projeto:**
     - *Didático-pedagógicos:* explicação estruturada (*"O que é"*, *"Para que serve"*), **analogias cotidianas** para ancoragem cognitiva (carroceria, chef de cozinha, bancada de trabalho, rodovias), dicas práticas de montagem e verificação formativa com *feedback* imediato;
     - *Funcionais:* órbita 360°, seleção por clique 3D (*Raycasting*), etiquetas flutuantes ou teclado (`1` a `8`), simulações de energia (`P`), fluxo de ar (`A`), perfil XMP/EXPO na BIOS e comparação entre saída de vídeo certa e errada;
     - *Não funcionais:* interface limpa e coerente, botão de **Ajuda** integrado, acessibilidade via teclado/leitores de tela (`aria-live`) e ampliação tipográfica (`A+`), leveza para computadores escolares com vídeo integrado e licenciamento aberto.

4. **Arquitetura, Esboço e Decomposição Modular para Reúso (Cap. 4 — Arquitetura dos OAs):**
   - **Aprendizado teórico:** Destaca a criação de **esboços/protótipos** (*roteiros*, *storyboards*, *mockups*) antes da programação para alinhar objetivos pedagógicos e implementação técnica, bem como a **decomposição do OA em componentes menores** (controle de **granularidade**, conforme Wiley, 2000) para ampliar o reúso em diferentes contextos e disciplinas.
   - **Aplicação no projeto:** Antes da codificação, foi elaborado o documento de direção e roteiro visual quadro a quadro ([`GUIA_DIRECAO_OA_3D.md`](./GUIA_DIRECAO_OA_3D.md)). Na arquitetura de software, tanto a modelagem 3D (`src/hardware/`) quanto a base pedagógica (`src/data/hardwareContent.js`) foram decompostas em **8 componentes modulares independentes**, permitindo ao docente trabalhar a arquitetura completa do PC ou reutilizar o recurso em recortes temáticos específicos (ex.: aula somente sobre memórias voláteis vs. armazenamento permanente, ou refrigeração e energia).

5. **Desenvolvimento e Padronização Web Interoperável (Cap. 5 — Desenvolvimento e Padrões):**
   - **Aprendizado teórico:** Relaciona a escolha tecnológica à tipologia do recurso (**simulação** e **software educacional**) e evidencia a importância dos padrões abertos — em especial os padrões **W3C** na Web — para assegurar interoperabilidade, longevidade e independência de plugins proprietários obsoletos.
   - **Aplicação no projeto:** Implementação integral em tecnologias abertas da Web (**HTML5, CSS3, ES Modules e WebGL via Three.js**), com geometria e texturas geradas 100% de forma procedural em código, garantindo portabilidade entre sistemas operacionais, carregamento instantâneo e funcionamento inclusive **offline**.

6. **Testes Técnicos, de Usabilidade, Acessibilidade e de Conteúdo (Cap. 6 — Testes e Qualidade):**
   - **Aprendizado teórico:** Diferencia o teste de um software comum do teste de um OA: além de eliminar defeitos técnicos, de usabilidade, portabilidade e acessibilidade, é indispensável validar a **corretude, atualização e precisão conceitual do conteúdo pedagógico**, evitando aprendizado inadequado ou desmotivação discente.
   - **Aplicação no projeto:** Revisão da precisão técnica e didática de todas as situações críticas de montagem representadas no 3D (uso de espaçadores no gabinete contra curto-circuito, encaixe da CPU pelo triângulo dourado sem aplicar força, *Dual Channel* nos slots `2` e `4`, orientação da ventoinha da fonte e conexão do monitor na GPU dedicada), somada à verificação de desempenho fluido, responsividade e navegação assistiva.

7. **Disponibilização, Acesso Facilitado, Documentação e Direitos Autorais (Cap. 7 — Disponibilização):**
   - **Aprendizado teórico:** Enfatiza que um OA de qualidade só cumpre seu papel de reúso se estiver publicado em ambiente de fácil acesso e alta disponibilidade (24h via Internet, sem barreiras complexas de instalação para professores e estudantes), acompanhado de orientações de uso, metadados descritivos claros e definição explícita de **direitos autorais e licenciamento**.
   - **Aplicação no projeto:** Publicação aberta e gratuita na Web em [Hardware 3D — Objeto de Aprendizagem Interativo](https://objeto-de-aprendizagem-hardware.vercel.app/) (acesso imediato pelo navegador em computadores, tablets e celulares, sem exigir instalação), documentação detalhada de execução local/offline, guia de controles integrado à interface e licença aberta **MIT** ([`LICENSE`](./LICENSE)).

8. **Avaliação Pedagógica e Protagonismo do Estudante (Cap. 8 — Avaliação Pedagógica):**
   - **Aprendizado teórico:** O ciclo de vida de um OA completa-se na verificação do **ganho pedagógico**, superando modelos expositivos tradicionais (aluno como receptor passivo de multimídia) em favor da **interação** (aluno como sujeito ativo) e do planejamento avaliativo em etapas (*pré-avaliação*, *aplicação guiada do OA* e *pós-avaliação*).
   - **Aplicação no projeto:** Inclusão da atividade formativa **"Teste seu entendimento"** no painel de cada um dos 8 componentes, oferecendo perguntas contextualizadas e *feedback* explicativo imediato tanto para acertos quanto para erros — recurso que apoia a autorregulação da aprendizagem pelo estudante e subsidia o professor em dinâmicas diagnósticas e avaliativas em sala de aula.

---

## Componentes Abordados e Recursos Didáticos

| Ordem | Componente | Destaques Visuais e Simulações no 3D |
| :---: | :--- | :--- |
| **1** | **Gabinete (Chassi)** | Estrutura com espaçadores dourados, botão *Power* luminoso, ventoinhas e simulação de **Fluxo de Ar (*Airflow*)**. |
| **2** | **Placa-Mãe (*Motherboard*)** | Trilhas de circuito impresso (PCB), VRM, chipset, slots DIMM/PCIe, conectores de energia e espelho traseiro de E/S. |
| **3** | **Processador (CPU)** | Elevação automática do cooler para exibir o soquete, a alavanca, o **alinhamento pelo triângulo dourado** e a pasta térmica. |
| **4** | **Cooler e Pasta Térmica** | Dissipador em torre com *heatpipes*, 14 aletas de alumínio e ventoinha com rotação axial. |
| **5** | **Memória RAM** | Módulos instalados nos **slots 2 e 4** com visualização de **Dual Channel** e foco na tela de **BIOS (Perfil XMP / EXPO a 6000 MT/s)**. |
| **6** | **SSD M.2 (NVMe)** | Unidade compacta conectada via barramento PCIe com contatos dourados e parafuso de fixação. |
| **7** | **Placa de Vídeo (GPU)** | Placa dedicada no slot PCIe x16 principal com 3 ventoinhas e simulação comparativa de **Saída Errada (Placa-Mãe)** vs. **Saída Certa (GPU)**. |
| **8** | **Fonte de Alimentação (PSU)** | Posicionamento na base com ventoinha voltada para a grade inferior e cabeamento essencial (**24 pinos**, **8 pinos da CPU** e **PCIe**). |

---

## Funcionalidades e Acessibilidade

- **Modelagem 100% procedural em código:** não depende de downloads externos de arquivos `.glb`/`.gltf` nem de fontes externas, carregando instantaneamente e funcionando **offline** em sala de aula;
- **Interação direta (Mouse, Toque e Teclado):** seleção por clique na peça 3D (*Raycasting*), clique nas etiquetas flutuantes, menu rápido de 8 componentes ou teclas numéricas;
- **Simulações em tempo real:**
  - **Fluxo de ar (`A`):** setas azuis indicam a entrada de ar frio frontal e setas laranjas indicam a exaustão de ar quente superior e traseira;
  - **PC ligado / desligado (`P`):** controla o giro das ventoinhas, a iluminação RGB sincronizada e o sinal de vídeo do monitor;
  - **Etiquetas (`L`):** exibe ou oculta as pílulas identificadoras sobre as peças para momentos de exposição docente ou desafio com a turma;
- **Inclusão e acessibilidade:** ampliação tipográfica (**`A+`**), foco visível para navegação via `Tab`, regiões `aria-live` para leitores de tela e layout responsivo para projetores, notebooks e celulares.

---

## Tecnologias Utilizadas

- **[Three.js](https://threejs.org/) (`v0.186.0`)** — Renderização 3D WebGL (`ACESFilmicToneMapping`, sombras `PCFSoftShadowMap`, materiais PBR e texturas dinâmicas via `CanvasTexture`) + `CSS2DRenderer`;
- **[Vite](https://vite.dev/)** — Servidor de desenvolvimento rápido e empacotamento estático otimizado;
- **HTML5, CSS3 e JavaScript (ES Modules)** — Sem frameworks pesados, priorizando desempenho em computadores escolares com vídeo integrado.

---

## Como Acessar ou Executar Localmente

### Acesso Online (Produção)
O Objeto de Aprendizagem está publicado e disponível gratuitamente pelo navegador, sem necessidade de instalação:
- **[Hardware 3D — Objeto de Aprendizagem Interativo](https://objeto-de-aprendizagem-hardware.vercel.app/)**

### Pré-requisitos (Execução Local)
- [Node.js](https://nodejs.org/) (versão 18 ou superior) e `npm`.

### Passo a passo

```bash
# 1. Acesse a pasta da aplicação web
cd oa-hardware-3d

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o endereço exibido no terminal (por padrão, `http://localhost:5173/`).

### Gerar versão de produção (estática)

```bash
cd oa-hardware-3d
npm run build
npm run preview
```

Os arquivos finais otimizados serão gerados em `oa-hardware-3d/dist/`, prontos para hospedagem estática em **GitHub Pages**, **Vercel**, **Netlify** ou servidor escolar local (`vite.config.js` já utiliza `base: './'` para compatibilidade com subdiretórios).

---

## Controles e Atalhos

| Ação | Mouse / Toque | Teclado |
| :--- | :--- | :---: |
| **Selecionar componente (1 a 8)** | Clicar na peça 3D, na etiqueta ou no menu *8 componentes* | `1` a `8` |
| **Girar câmera (Órbita)** | Arrastar com botão esquerdo / 1 dedo | — |
| **Mover câmera (Pan)** | Arrastar com botão direito / 2 dedos | — |
| **Aproximar / Afastar (Zoom)** | Roda do mouse / gesto de pinça | — |
| **Alternar Fluxo de Ar (*Airflow*)** | Botão *Fluxo de ar* na barra inferior | `A` |
| **Ligar / Desligar o PC** | Botão *PC ligado / desligado* na barra inferior | `P` |
| **Mostrar / Ocultar Etiquetas** | Botão *Etiquetas* na barra inferior | `L` |
| **Voltar à Visão Geral** | Botão *Visão geral* no topo | `Esc` |

---

## Estrutura do Projeto

```text
oa-hardware-3d/
├── index.html                    # Estrutura semântica e controles acessíveis da interface
├── package.json                  # Scripts e dependências (Three.js + Vite)
├── vite.config.js                # Configuração de build com caminhos relativos (base: './')
└── src/
    ├── main.js                   # Orquestração da cena, estados e loop de animação
    ├── data/
    │   └── hardwareContent.js    # Conteúdo didático, analogias, dicas, câmeras e mini-quiz
    ├── scene/
    │   ├── setupScene.js         # WebGLRenderer, CSS2DRenderer, céu, névoa e iluminação
    │   ├── environment.js        # Cenário externo low-poly (mesa, gramado, árvores, nuvens)
    │   └── cameraRig.js          # OrbitControls, transições suaves e Raycaster
    ├── hardware/
    │   ├── materials.js          # Paleta PBR e CanvasTextures procedurais (PCB e monitor/BIOS)
    │   ├── pcCase.js             # Gabinete, espaçadores, botão Power, vidro e ventoinhas
    │   ├── motherboard.js        # Placa-mãe, soquete, slots DIMM/PCIe e espelho traseiro
    │   ├── cpu.js                # Processador, marcação triangular dourada e pasta térmica
    │   ├── cooler.js             # Dissipador torre, moldura vazada e ventoinha axial
    │   ├── ram.js                # Módulos RAM nos slots 2 e 4 + indicadores Dual Channel
    │   ├── ssd.js                # SSD M.2 NVMe e parafuso de fixação
    │   ├── gpu.js                # Placa de vídeo dedicada com 3 ventoinhas e saídas traseiras
    │   ├── psu.js                # Fonte de alimentação e cabos 24 pinos, 8 pinos e PCIe
    │   └── peripherals.js        # Monitor interativo, teclado, mouse e simulação do cabo de vídeo
    ├── effects/
    │   ├── rgbController.js      # Controle de rotação das ventoinhas e ciclo RGB
    │   └── airflowSystem.js      # Animação de fluxo de ar frio (entrada) e quente (saída)
    ├── ui/
    │   ├── labels3D.js           # Etiquetas 3D flutuantes sincronizadas aos componentes
    │   ├── infoPanel.js          # Painel explicativo lateral e mini-quiz formativo
    │   └── toolbar.js            # Barra de ferramentas, menu acessível e atalhos de teclado
    └── styles/
        └── main.css              # Estilos responsivos, contraste e ampliação tipográfica
```

---

## Reutilização Educacional e Licença

Este Objeto de Aprendizagem é autoral e pode ser livremente utilizado, adaptado e compartilhado para fins educacionais em disciplinas de Informática Básica, Arquitetura e Manutenção de Computadores, Introdução à Computação e cursos técnicos integrados ao Ensino Médio.

Distribuído sob a licença **MIT** para o código-fonte.
