# Hardware 3D — Objeto de Aprendizagem Interativo

Recurso educacional digital interativo em **3D (Three.js)** desenvolvido para apoiar aulas de **Arquitetura e Montagem de Computadores no Ensino Médio**. O estudante ou professor pode girar o computador em 360°, clicar diretamente sobre os componentes internos ou em suas etiquetas e explorar o que é cada peça, para que serve, boas práticas de montagem e verificações rápidas de aprendizagem.

O projeto foi concebido seguindo os princípios de intencionalidade pedagógica, usabilidade, acessibilidade e reusabilidade da **Metodologia INTERA** (*Inteligência em Tecnologias Educacionais e Recursos Acessíveis*).

---

## Objetivos de Aprendizagem

- **Identificar** espacialmente os **8 componentes essenciais** de um computador pessoal dentro do gabinete;
- **Compreender** a função individual e a interdependência entre processamento, memória volátil, armazenamento permanente, placa-mãe, processamento gráfico, alimentação elétrica e refrigeração;
- **Reconhecer** cuidados práticos de montagem e **evitar erros comuns** (como forçar o processador no soquete, instalar memórias fora do *Dual Channel* ou conectar o monitor na saída de vídeo incorreta);
- **Verificar** a compreensão dos conceitos por meio de perguntas rápidas com retorno imediato em cada componente.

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

## Como Executar Localmente

### Pré-requisitos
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
