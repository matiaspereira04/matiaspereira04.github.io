/* ==========================================================================
   CONTROLADORES INTERATIVOS DO PORTFOLIO — MATIAS PEREIRA
   ========================================================================== */

/* ==========================================================================
   1. LISTA DE PROJETOS DA PÁGINA INICIAL (CARROSSEL)
   --------------------------------------------------------------------------
   RESOLUÇÃO RECOMENDADA PARA AS CAPAS:
   - Proporção vertical 3:4 (ex: 900x1200 px ou 1080x1440 px) para enquadramento
     ideal, mas qualquer imagem (.png, .jpg, .webp, .svg) preenche 100% do
     retângulo automaticamente sem distorcer.

   COMO EDITAR OU ADICIONAR UM NOVO PROJETO:
   - href:       Nome do ficheiro HTML do projeto (ex: "projeto-spectraland.html")
   - title:      Nome que aparece em baixo no cartão (em maiúsculas)
   - titles:     (Opcional) Traduções do nome do cartão em pt, fr e en
   - image:      Caminho da imagem de capa dentro de assets/images/
   - altSurface: true para fundo claro, false para fundo escuro

   EXEMPLO PARA ADICIONAR UM NOVO PROJETO (copia e cola dentro da lista abaixo):
   {
     href: "projeto-vestigios.html",
     title: "VESTÍGIOS",
     titles: { pt: "VESTÍGIOS", fr: "VESTÍGIOS", en: "VESTÍGIOS" },
     image: "assets/images/capa-vestigios.png",
     altSurface: false
   },
   ========================================================================== */
const CAROUSEL_ITEMS = [
  {
    href: "projeto-studio.html",
    title: "STAGE KENDIR STUDIOS",
    titles: {
      pt: "ESTÁGIO KENDIR STUDIOS",
      fr: "STAGE KENDIR STUDIOS",
      en: "KENDIR STUDIOS INTERNSHIP"
    },
    image: "assets/images/EstagioKendir/capa-estagiokendir.png",
    altSurface: false
  },
  {
    href: "projeto-spectraland.html",
    title: "SPECTRALAND",
    titles: {
      pt: "SPECTRALAND",
      fr: "SPECTRALAND",
      en: "SPECTRALAND"
    },
    image: "assets/images/Spectraland/capa-spectraland.png",
    altSurface: false
  },
  {
    href: "projeto-ecolab.html",
    title: "ECOMPLEX",
    titles: {
      pt: "ECOMPLEX",
      fr: "ECOMPLEX",
      en: "ECOMPLEX"
    },
    image: "assets/images/Ecolab/capa-ecolab.png",
    altSurface: false
  },
  {
    href: "projeto-azulejos.html",
    title: "AZULEJO DIGITAL FEST",
    titles: {
      pt: "AZULEJO DIGITAL FEST",
      fr: "AZULEJO DIGITAL FEST",
      en: "AZULEJO DIGITAL FEST"
    },
    image: "assets/images/Azulejo/capa-azulejo.png",
    altSurface: true
  },
  {
    href: "projeto-narrative.html",
    title: "LE SECRET DU VILLAGE",
    titles: {
      pt: "O SEGREDO DA VILA",
      fr: "LE SECRET DU VILLAGE",
      en: "THE VILLAGE SECRET"
    },
    image: "assets/images/OSegredoDaVila/osegredodavila-capa.png",
    altSurface: false
  }
];

/* ==========================================================================
   1B. TRADUÇÕES DO SITE (PT / FR / EN)
   --------------------------------------------------------------------------
   - Para alterar qualquer texto em Português (pt), Francês (fr) ou Inglês (en),
     basta editar a linha correspondente abaixo.
   ========================================================================== */
const TRANSLATIONS = {
  fr: {
    page_title_home: "Matias Pereira - Projets",
    page_title_stage: "Matias Pereira - Stage Février 2027",
    page_title_studio: "Matias Pereira - STAGE KENDIR STUDIOS",
    page_title_spectraland: "Matias Pereira - SPECTRALAND",
    page_title_ecolab: "Matias Pereira - ECOMPLEX",
    page_title_azulejos: "Matias Pereira - AZULEJO DIGITAL FEST",
    page_title_narrative: "Matias Pereira - LE SECRET DU VILLAGE",

    nav_projects: "PROJETS",
    nav_stage: "STAGE · FÉV 27",
    nav_prev: "← PRÉCÉDENT",
    nav_all: "TOUS LES PROJETS",
    nav_next: "SUIVANT →",
    retro_label: "RÉTROSPECTIVE TECHNIQUE",

    stage_poster_title: "<span>STAGE</span><span>FÉVRIER</span><span>2027</span>",
    stage_duration: "64 JOURS UTILS",
    stage_disciplines: "GAMEPLAY PROGRAMER · LEVEL DESIGN · WEB INTERACTIF · ETC",
    stage_about_kicker: "À PROPOS",
    stage_about_p1: "Étudiant de 21 ans en licence de Multimédia à fMAD (Porto), je me spécialise dans la programmation de gameplay et de systèmes sous Unity/C#, le level design ainsi que le développement web interactif. Mon parcours croise direction artistique, architecture logicielle et prototypage rapide pour relier intention créative et exécution technique.",
    stage_about_p2: "Trilingue en français, portugais et anglais, j’accorde une attention particulière à la lisibilité des mécaniques, à la précision des contrôles et à la cohérence visuelle de chaque expérience.",
    stage_goal_kicker: "OBJECTIF",
    stage_goal_p1: "Je recherche un stage curriculaire de 64 jours ouvrés à partir de février 2027, en France ou au Portugal, au sein d’un studio de jeux vidéo ou d’une équipe de création d’expériences interactives.",
    stage_exp_kicker: "EXPÉRIENCE",
    stage_exp_p1: "Expérience préalable d’environ 5 mois en stage au sein d’un studio de jeux vidéo, complétée par la réalisation de jeux 3D d’exploration, d’architectures narratives modulaires et d’interfaces web sur mesure.",
    stage_cv_btn: "CV (PDF) ↗",
    stage_copy_btn: "COPIER L’EMAIL",
    stage_copied_btn: "EMAIL COPIÉ ✓",

    studio_title: "STUDIO DE JEUX",
    studio_p1: "Immersion d'environ cinq mois au sein d’un studio de développement de jeux vidéo éducatifs sur une production commerciale soumise à un accord de confidentialité. J’y ai intégré le pipeline quotidien d’une équipe pluridisciplinaire réunissant programmeurs gameplay, artistes 3D et game designers.",
    studio_p2: "Mes missions couvraient l’implémentation et création d'exercices éducatifs interactifs, le débogage de scènes de jeu ainsi que l’itération rapide sur les retours de playtests internes afin de garantir une prise en main fluide et cohérente.",
    studio_p3: "Cette expérience en conditions réelles m’a appris à structurer un code propre et maintenable sous contraintes de livraison, à travailler en équipe avec des deadlines, à dialoguer efficacement entre pôles artistiques et techniques et augmenter drastiquement mes capacités en programmation.",

    spectraland_title: "SPECTRALAND",
    spectraland_p1: "Développé sous Unity et C#, SpectraLand est un jeu d’exploration et de réflexion à la troisième personne se déroulant sur une île isolée dominée par ses trois tours et doté de fins multiples. Dans ce projet, j’ai assuré 100 % de la conception du monde (level design) ainsi que la programmation intégrale des trois principales d’énigmes.",
    spectraland_p2: "Chaque tour repose sur une mécanique singulière : un puzzle l'on peut changer le niveau de trois statuetes verticales, un puzzle de logique mathématique et un système de redirection de faisceaux laser permettant de déverrouiller progressivement le cœur et le secret de l’île.",
    spectraland_p3: "L’architecture spatiale de l’île a été pensée pour guider naturellement le regard du joueur sans surcharger l’interface, en utilisant la verticalité des tours et les lignes de vue comme repères d’orientation permanents.",
    spectraland_retro: "Réalisé en 2023, aujourd’hui, j'optimiserais d'avantage le monde et les scripts présents.",

    ecolab_title: "ECOMPLEX",
    ecolab_p1: "Ecomplex est une simulation d’action-réflexion en 2.5D dans laquelle un prototype de robot passe une série d’épreuves de recyclage urbain à travers plusieurs environnements thématiques (plage, rue...). Dans ce projet, j’ai programmé les mécaniques centrales de gameplay notamment les puzzles, la progression des niveaux et l’intégration sonore complète.",
    ecolab_p2: "Le rythme de jeu s’articule autour de la gestion du tri des déchets dans les bonnes poubelles dont la cadence et les contraintes évoluent au fil des niveaux.",
    ecolab_retro: "Réalisé en 2023, le module d’inventaire confié à un coéquipier étant resté incomplet, les niveaux ne pouvaient pas être complétés. Aujourd’hui, je referais tout le système d'inventaire afin de pouvoir tester le jeu dans son intégralité. Une optimsation graphique aussi serait nécésssaire",

    azulejos_title: "AZULEJO DIGITAL FEST",
    azulejos_p1: "Azulejo Digital Fest est une création web complète, de la maquette UI/UX sous Figma jusqu’à l’intégration front-end en HTML5, CSS et JavaScript, inspirée par la géométrie modulaire des carreaux de faïence traditionnels portugais.",
    azulejos_p2: "Azulejo Digital Festival est un festival dédié aux arts numériques, au design et aux nouvelles technologies créatives. Pensé comme un espace de rencontre et de découverte, l’événement rassemble des projets expérimentaux, des installations interactives, des créations visuelles et des prises de parole d’artistes, de designers et de chercheurs.",

    narrative_title: "LE SECRET DU VILLAGE",
    narrative_p1: "Développement en tant que programmeur unique d’un moteur narratif interactif à embranchements, reposant sur un arbre de décisions conditionnelles.",
    narrative_p2: "L’architecture évalue en continu les choix effectués par le joueur à travers les différentes scènes, maintient la cohérence des variables narratives et débloque des fins multiples selon les trajectoires empruntées.",
    narrative_p3: "Dans ce jeu d'horreur psychologique interactif, vous incarnez un homme qui se réveille amnésique et pris d'une violente migraine, entouré d'indices reliant la mystérieuse « Famille Woods » à une série d'accidents survenus depuis dix ans sur une route isolée. Guidé par une étrange urgence, il prend la route jusqu'à une demeure abandonnée au cœur des bois pour tenter de comprendre ce qui lui arrive. Tout au long de l'exploration, vous devrez gérer votre santé, votre santé mentale, votre peur et votre fatigue, récupérer des objets utiles et faire des choix décisifs parfois sous pression qui orienteront le déroulement de l'histoire vers différentes fins.",
    narrative_retro: "Avec le recul, je pense que l'histoire doit être reécrite avec une meilleure et un dynamisque plus partagé au sein de l'aventure."
  },

  pt: {
    page_title_home: "Matias Pereira - Projetos",
    page_title_stage: "Matias Pereira - Estágio Fevereiro 2027",
    page_title_studio: "Matias Pereira - ESTÁGIO KENDIR STUDIOS",
    page_title_spectraland: "Matias Pereira - SPECTRALAND",
    page_title_ecolab: "Matias Pereira - ECOMPLEX",
    page_title_azulejos: "Matias Pereira - AZULEJO DIGITAL FEST",
    page_title_narrative: "Matias Pereira - O SEGREDO DA VILA",

    nav_projects: "PROJETOS",
    nav_stage: "ESTÁGIO · FEV 27",
    nav_prev: "← ANTERIOR",
    nav_all: "TODOS OS PROJETOS",
    nav_next: "SEGUINTE →",
    retro_label: "RETROSPETIVA TÉCNICA",

    stage_poster_title: "<span>ESTÁGIO</span><span>FEVEREIRO</span><span>2027</span>",
    stage_duration: "64 DIAS ÚTEIS",
    stage_disciplines: "GAMEPLAY PROGRAMMER · LEVEL DESIGN · WEB INTERATIVA · ETC",
    stage_about_kicker: "SOBRE MIM",
    stage_about_p1: "Estudante de 21 anos na licenciatura em Multimédia na fMAD (Porto), especializo-me na programação de gameplay e sistemas em Unity/C#, level design e desenvolvimento web interativo. O meu percurso cruza direção artística, arquitetura de software e prototipagem rápida para ligar intenção criativa e execução técnica.",
    stage_about_p2: "Trilingue em português, francês e inglês, dou especial atenção à legibilidade das mecânicas, à precisão dos controlos e à coerência visual de cada experiência.",
    stage_goal_kicker: "OBJETIVO",
    stage_goal_p1: "Procuro um estágio curricular de 64 dias úteis a partir de fevereiro de 2027, em França ou em Portugal, integrado num estúdio de videojogos ou numa equipa de criação de experiências interativas.",
    stage_exp_kicker: "EXPERIÊNCIA",
    stage_exp_p1: "Experiência prévia de cerca de 5 meses em estágio num estúdio de videojogos, complementada pela criação de jogos 3D de exploração, arquiteturas narrativas modulares e interfaces web à medida.",
    stage_cv_btn: "CV (PDF) ↗",
    stage_copy_btn: "COPIAR EMAIL",
    stage_copied_btn: "EMAIL COPIADO ✓",

    studio_title: "ESTÚDIO DE JOGOS",
    studio_p1: "Imersão de cerca de cinco meses num estúdio de desenvolvimento de videojogos educativos numa produção comercial sujeita a um acordo de confidencialidade. Integrei o pipeline diário de uma equipa multidisciplinar que reunia programadores de gameplay, artistas 3D e game designers.",
    studio_p2: "As minhas funções abrangiam a implementação e criação de exercícios educativos interativos, a depuração de cenas de jogo e a iteração rápida com base no feedback dos playtests internos, garantindo uma jogabilidade fluida e coerente.",
    studio_p3: "Esta experiência em contexto real ensinou-me a estruturar código limpo e sustentável sob prazos de entrega, a trabalhar em equipa com deadlines, a comunicar eficazmente entre as áreas artística e técnica e a evoluir drasticamente nas minhas capacidades de programação.",

    spectraland_title: "SPECTRALAND",
    spectraland_p1: "Desenvolvido em Unity e C#, SpectraLand é um jogo de exploração e puzzles na terceira pessoa passado numa ilha isolada dominada pelas suas três torres e com múltiplos finais. Neste projeto, assegurei 100% da conceção do mundo (level design) bem como a programação integral dos três principais sistemas de enigmas.",
    spectraland_p2: "Cada torre baseia-se numa mecânica própria: um puzzle onde se altera o nível de três estatuetas verticais, um puzzle de lógica matemática e um sistema de redirecionamento de feixes laser que permite desbloquear progressivamente o coração e o segredo da ilha.",
    spectraland_p3: "A arquitetura espacial da ilha foi pensada para guiar naturalmente o olhar do jogador sem sobrecarregar a interface, utilizando a verticalidade das torres e as linhas de visão como referências permanentes de orientação.",
    spectraland_retro: "Realizado em 2023; hoje em dia otimizaria ainda mais o mundo e os scripts existentes.",

    ecolab_title: "ECOMPLEX",
    ecolab_p1: "Ecomplex é uma simulação de ação e lógica em 2.5D na qual um protótipo de robô enfrenta uma série de provas de reciclagem urbana em vários ambientes temáticos (praia, rua...). Neste projeto, programei as mecânicas centrais de gameplay, nomeadamente os puzzles, a progressão dos níveis e a integração sonora completa.",
    ecolab_p2: "O ritmo de jogo articula-se em torno da gestão da triagem de resíduos nos contentores corretos, cuja cadência e restrições evoluem ao longo dos níveis.",
    ecolab_retro: "Realizado em 2023; como o módulo de inventário confiado a um colega ficou incompleto, os níveis não podiam ser concluídos. Hoje refaria todo o sistema de inventário para poder testar o jogo na íntegra. Uma otimização gráfica também seria necessária.",

    azulejos_title: "AZULEJO DIGITAL FEST",
    azulejos_p1: "Azulejo Digital Fest é uma criação web completa, desde o protótipo UI/UX no Figma até à integração front-end em HTML5, CSS e JavaScript, inspirada na geometria modular dos azulejos tradicionais portugueses.",
    azulejos_p2: "O Azulejo Digital Festival é um festival dedicado às artes digitais, ao design e às novas tecnologias criativas. Pensado como um espaço de encontro e descoberta, o evento reúne projetos experimentais, instalações interativas, criações visuais e palestras de artistas, designers e investigadores.",

    narrative_title: "O SEGREDO DA VILA",
    narrative_p1: "Desenvolvimento como programador único de um motor narrativo interativo com ramificações, baseado numa árvore de decisões condicionais.",
    narrative_p2: "A arquitetura avalia continuamente as escolhas feitas pelo jogador ao longo das diferentes cenas, mantém a coerência das variáveis narrativas e desbloqueia múltiplos finais consoante os caminhos percorridos.",
    narrative_p3: "Neste jogo interativo de terror psicológico, assumes o papel de um homem que acorda amnésico e com uma forte enxaqueca, rodeado de pistas que ligam a misteriosa «Família Woods» a uma série de acidentes ocorridos ao longo de dez anos numa estrada isolada. Guiado por uma estranha urgência, segue viagem até uma mansão abandonada no meio da floresta para tentar perceber o que lhe está a acontecer. Durante a exploração, terás de gerir a tua saúde, sanidade mental, medo e fadiga, recolher objetos úteis e tomar decisões cruciais — por vezes sob pressão — que conduzirão o desenrolar da história para diferentes finais.",
    narrative_retro: "Em retrospetiva, considero que a história deveria ser reescrita com um ritmo mais equilibrado e uma dinâmica mais partilhada ao longo da aventura."
  },

  en: {
    page_title_home: "Matias Pereira - Projects",
    page_title_stage: "Matias Pereira - Internship February 2027",
    page_title_studio: "Matias Pereira - KENDIR STUDIOS INTERNSHIP",
    page_title_spectraland: "Matias Pereira - SPECTRALAND",
    page_title_ecolab: "Matias Pereira - ECOMPLEX",
    page_title_azulejos: "Matias Pereira - AZULEJO DIGITAL FEST",
    page_title_narrative: "Matias Pereira - THE VILLAGE SECRET",

    nav_projects: "PROJECTS",
    nav_stage: "INTERNSHIP · FEB 27",
    nav_prev: "← PREVIOUS",
    nav_all: "ALL PROJECTS",
    nav_next: "NEXT →",
    retro_label: "TECHNICAL RETROSPECTIVE",

    stage_poster_title: "<span>INTERNSHIP</span><span>FEBRUARY</span><span>2027</span>",
    stage_duration: "64 WORKING DAYS",
    stage_disciplines: "GAMEPLAY PROGRAMMER · LEVEL DESIGN · INTERACTIVE WEB · ETC",
    stage_about_kicker: "ABOUT ME",
    stage_about_p1: "21-year-old Multimedia undergraduate student at fMAD (Porto), specializing in Unity/C# gameplay and systems programming, level design, and interactive web development. My background bridges art direction, software architecture, and rapid prototyping to connect creative intent with technical execution.",
    stage_about_p2: "Trilingual in French, Portuguese, and English, I pay close attention to mechanical readability, control responsiveness, and the visual coherence of every experience.",
    stage_goal_kicker: "OBJECTIVE",
    stage_goal_p1: "I am seeking a 64-working-day curricular internship starting in February 2027, in France or Portugal, within a video game studio or an interactive experience creation team.",
    stage_exp_kicker: "EXPERIENCE",
    stage_exp_p1: "Prior ~5-month internship experience at a video game studio, complemented by building 3D exploration games, modular narrative architectures, and custom web interfaces.",
    stage_cv_btn: "CV (PDF) ↗",
    stage_copy_btn: "COPY EMAIL",
    stage_copied_btn: "EMAIL COPIED ✓",

    studio_title: "GAME STUDIO",
    studio_p1: "Approximately five-month immersion inside an educational video game development studio working on a commercial production under a non-disclosure agreement. I joined the daily pipeline of a multidisciplinary team bringing together gameplay programmers, 3D artists, and game designers.",
    studio_p2: "My responsibilities covered implementing and creating interactive educational exercises, debugging game scenes, and rapidly iterating on internal playtest feedback to ensure smooth and cohesive controls.",
    studio_p3: "This real-world experience taught me how to structure clean, maintainable code under delivery constraints, work within a deadline-driven team, communicate effectively between artistic and technical departments, and dramatically improve my programming skills.",

    spectraland_title: "SPECTRALAND",
    spectraland_p1: "Developed in Unity and C#, SpectraLand is a third-person exploration and puzzle game set on an isolated island dominated by its three towers and featuring multiple endings. On this project, I handled 100% of the world design (level design) as well as programming all three core puzzle systems.",
    spectraland_p2: "Each tower is built around a distinct mechanic: a puzzle where you adjust the levels of three vertical statuettes, a mathematical logic puzzle, and a laser-beam redirection system used to progressively unlock the island's core and secret.",
    spectraland_p3: "The island's spatial architecture was designed to naturally guide the player's gaze without cluttering the UI, using the verticality of the towers and sightlines as constant orientation landmarks.",
    spectraland_retro: "Created in 2023; today, I would further optimize both the world and the existing scripts.",

    ecolab_title: "ECOMPLEX",
    ecolab_p1: "Ecomplex is a 2.5D action-puzzle simulation in which a prototype robot undergoes a series of urban recycling trials across several themed environments (beach, street...). In this project, I programmed the core gameplay mechanics—including the puzzles—level progression, and complete audio integration.",
    ecolab_p2: "The gameplay pacing revolves around sorting waste into the proper bins, with speed and constraints escalating across levels.",
    ecolab_retro: "Built in 2023; because the inventory module assigned to a teammate remained unfinished, levels could not be completed. Today, I would rebuild the entire inventory system so the game can be tested from start to finish. Graphical optimization would also be necessary.",

    azulejos_title: "AZULEJO DIGITAL FEST",
    azulejos_p1: "Azulejo Digital Fest is a complete web creation, from UI/UX wireframes and mockups in Figma to front-end implementation in HTML5, CSS, and JavaScript, inspired by the modular geometry of traditional Portuguese tiles.",
    azulejos_p2: "Azulejo Digital Festival is a festival dedicated to digital arts, design, and emerging creative technologies. Conceived as a space for encounter and discovery, the event brings together experimental projects, interactive installations, visual creations, and talks by artists, designers, and researchers.",

    narrative_title: "THE VILLAGE SECRET",
    narrative_p1: "Developed as sole programmer an interactive branching narrative engine built around a conditional decision tree.",
    narrative_p2: "The architecture continuously evaluates the choices made by the player across scenes, maintains narrative variable consistency, and unlocks multiple endings depending on the paths taken.",
    narrative_p3: "In this interactive psychological horror game, you play as a man who wakes up amnesic with a severe migraine, surrounded by clues linking the mysterious \"Woods Family\" to a string of accidents over the past ten years on an isolated road. Driven by a strange sense of urgency, he sets out toward an abandoned mansion deep in the woods to uncover what is happening to him. Throughout the exploration, you must manage your health, sanity, fear, and fatigue, gather useful items, and make decisive—sometimes time-pressured—choices that steer the story toward multiple endings.",
    narrative_retro: "In hindsight, I believe the story should be rewritten with stronger pacing and a more balanced dynamic throughout the adventure."
  }
};

function getSavedLang() {
  const saved = localStorage.getItem("portfolio-lang");
  return saved === "pt" || saved === "fr" || saved === "en" ? saved : "fr";
}

function getCardTitle(item, lang) {
  if (item.titles && item.titles[lang]) return item.titles[lang];
  return item.title;
}

function updateDocumentTitle(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  const path = window.location.pathname;
  if (path.endsWith("infos.html")) {
    document.title = dict.page_title_stage;
  } else if (path.endsWith("projeto-studio.html")) {
    document.title = dict.page_title_studio;
  } else if (path.endsWith("projeto-spectraland.html")) {
    document.title = dict.page_title_spectraland;
  } else if (path.endsWith("projeto-ecolab.html")) {
    document.title = dict.page_title_ecolab;
  } else if (path.endsWith("projeto-azulejos.html")) {
    document.title = dict.page_title_azulejos;
  } else if (path.endsWith("projeto-narrative.html")) {
    document.title = dict.page_title_narrative;
  } else {
    document.title = dict.page_title_home;
  }
}

function applyLanguage(lang) {
  const safeLang = TRANSLATIONS[lang] ? lang : "fr";
  const dict = TRANSLATIONS[safeLang];

  document.documentElement.lang = safeLang;
  localStorage.setItem("portfolio-lang", safeLang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".project-card").forEach((card) => {
    const idx = Number(card.dataset.itemIndex);
    const item = CAROUSEL_ITEMS[idx];
    if (!item) return;
    const localizedTitle = getCardTitle(item, safeLang);
    const titleEl = card.querySelector(".project-card-title");
    const imgEl = card.querySelector("img");
    if (titleEl) titleEl.textContent = localizedTitle;
    if (imgEl) imgEl.alt = localizedTitle;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === safeLang);
  });

  updateDocumentTitle(safeLang);
}

function initLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });
  applyLanguage(getSavedLang());
}

/* ==========================================================================
   2. ALTERNÂNCIA DE TEMA (MODO CLARO / MODO ESCURO)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ==========================================================================
   3. CARROSSEL INFINITO FLUIDO NA PÁGINA INICIAL (index.html)
   - Arrastar 1:1 sem saltos (usa deslocamento incremental stepDx em cada frame)
   - Roda do rato / trackpad e setas ← →
   ========================================================================== */
function initInfiniteCarousel() {
  const viewport = document.getElementById("carousel-viewport");
  const track = document.getElementById("carousel-track");
  if (!viewport || !track) return;

  const activeLang = getSavedLang();
  const setsCount = 3;
  const fragment = document.createDocumentFragment();

  for (let s = 0; s < setsCount; s++) {
    CAROUSEL_ITEMS.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "project-card" + (item.altSurface ? " is-alt-surface" : "");
      card.dataset.href = item.href;
      card.dataset.itemIndex = String(idx);
      const localizedTitle = getCardTitle(item, activeLang);

      card.innerHTML = `
        <div class="project-card-visual">
          <img src="${item.image}" alt="${localizedTitle}" loading="eager" draggable="false" />
        </div>
        <div class="project-card-footer">
          <h2 class="project-card-title">${localizedTitle}</h2>
        </div>
      `;
      fragment.appendChild(card);
    });
  }
  track.appendChild(fragment);

  let singleSetWidth = 0;
  let currentX = 0;
  let targetX = 0;

  let isDragging = false;
  let activePointerId = null;
  let lastPointerX = 0;
  let totalDragDistance = 0;
  let velocity = 0;
  let lastMoveTime = 0;

  function measure(resetPosition = false) {
    const firstCard = track.querySelector(".project-card");
    if (!firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width;
    const prevSetWidth = singleSetWidth || cardWidth * CAROUSEL_ITEMS.length;
    singleSetWidth = cardWidth * CAROUSEL_ITEMS.length;

    if (resetPosition) {
      currentX = -singleSetWidth;
      targetX = -singleSetWidth;
    } else if (prevSetWidth > 0) {
      const ratio = singleSetWidth / prevSetWidth;
      currentX *= ratio;
      targetX *= ratio;
    }
  }

  measure(true);
  window.addEventListener("resize", () => measure(false));

  // Bloqueia arrasto nativo fantasma do browser
  viewport.addEventListener("dragstart", (e) => e.preventDefault());

  // Scroll suave com roda do rato ou trackpad
  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const clampedDelta = Math.max(-120, Math.min(120, rawDelta));
      targetX -= clampedDelta * 0.9;
    },
    { passive: false }
  );

  function finishDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove("is-dragging");

    if (activePointerId !== null) {
      try {
        viewport.releasePointerCapture(activePointerId);
      } catch (_) {}
      activePointerId = null;
    }

    // Se arrastou (>= 6px), aplica inércia suave apenas se ainda estava em movimento
    if (totalDragDistance >= 6) {
      if (performance.now() - lastMoveTime < 70) {
        targetX += velocity * 2.8;
      }
      return;
    }

    // Se foi um clique curto sem arrastar, abre a página do projeto
    if (e && typeof e.clientX === "number" && typeof e.clientY === "number") {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const card = el && el.closest ? el.closest(".project-card") : null;
      if (card && card.dataset.href) {
        window.location.href = card.dataset.href;
      }
    }
  }

  // Início do clique / arrasto
  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDragging = true;
    activePointerId = e.pointerId;
    totalDragDistance = 0;
    velocity = 0;
    lastPointerX = e.clientX;
    lastMoveTime = performance.now();

    // Fixa targetX no ponto atual para travar qualquer deslize anterior
    targetX = currentX;
    viewport.classList.add("is-dragging");

    try {
      viewport.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  // Movimento incremental: soma apenas a diferença desde o último evento (stepDx),
  // evitando saltos quando o loop infinito dá a volta
  viewport.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    if (e.pointerType === "mouse" && (e.buttons & 1) === 0) {
      finishDrag(e);
      return;
    }

    const stepDx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    totalDragDistance += Math.abs(stepDx);

    velocity = Math.max(-24, Math.min(24, stepDx));
    lastMoveTime = performance.now();

    targetX += stepDx;
  });

  viewport.addEventListener("pointerup", finishDrag);
  viewport.addEventListener("pointercancel", () => finishDrag(null));
  window.addEventListener("blur", () => finishDrag(null));

  // Navegação por setas do teclado (← / →)
  window.addEventListener("keydown", (e) => {
    const firstCard = track.querySelector(".project-card");
    const step = firstCard ? firstCard.getBoundingClientRect().width : 360;
    if (e.key === "ArrowRight") {
      targetX -= step;
    } else if (e.key === "ArrowLeft") {
      targetX += step;
    }
  });

  // Loop de animação contínuo
  function animate() {
    const ease = isDragging ? 0.38 : 0.1;
    currentX += (targetX - currentX) * ease;

    if (singleSetWidth > 0) {
      if (currentX <= -2 * singleSetWidth) {
        currentX += singleSetWidth;
        targetX += singleSetWidth;
      } else if (currentX > -singleSetWidth) {
        currentX -= singleSetWidth;
        targetX -= singleSetWidth;
      }
    }

    track.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

/* ==========================================================================
   4. GALERIA MODULAR MULTI-IMAGEM & LIGHTBOX NAS PÁGINAS DE PROJETO
   - Funciona com 1 imagem ou com várias imagens (.project-slide)
   - Clicar na imagem abre em ecrã inteiro; setas ← → navegam entre imagens
   ========================================================================== */
function initProjectGalleryAndLightbox() {
  const mediaStage = document.getElementById("project-media-stage");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  if (!mediaStage || !lightbox || !lightboxImg) return;

  const slides = Array.from(mediaStage.querySelectorAll(".project-slide"));
  if (!slides.length) return;

  const galleryNav = document.getElementById("project-gallery-nav");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");
  const counterEl = document.getElementById("gallery-counter");

  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxCounter = document.getElementById("lightbox-counter");

  let currentIndex = 0;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function showSlide(newIndex) {
    currentIndex = (newIndex + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === currentIndex);
    });

    const label = `${pad2(currentIndex + 1)} / ${pad2(slides.length)}`;
    if (counterEl) counterEl.textContent = label;
    if (lightboxCounter) lightboxCounter.textContent = label;

    const activeImg = slides[currentIndex].querySelector("img");
    if (activeImg && lightbox.classList.contains("is-open")) {
      lightboxImg.src = activeImg.src;
      lightboxImg.alt = activeImg.alt;
    }
  }

  // Mostra as setas e o contador automaticamente quando houver 2 ou mais imagens
  if (slides.length > 1) {
    if (galleryNav) galleryNav.hidden = false;
    if (lightboxPrev) lightboxPrev.hidden = false;
    if (lightboxNext) lightboxNext.hidden = false;
    if (lightboxCounter) lightboxCounter.hidden = false;
  }

  showSlide(0);

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(currentIndex + 1);
    });
  }

  function openLightbox() {
    const activeImg = slides[currentIndex].querySelector("img");
    if (!activeImg) return;
    lightboxImg.src = activeImg.src;
    lightboxImg.alt = activeImg.alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  mediaStage.addEventListener("click", openLightbox);
  mediaStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox();
    }
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(currentIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(currentIndex + 1);
    });
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target === lightboxClose) {
      closeLightbox();
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  window.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      if (slides.length > 1 && e.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (slides.length > 1 && e.key === "ArrowRight") showSlide(currentIndex + 1);
    } else if (slides.length > 1) {
      if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (e.key === "ArrowRight") showSlide(currentIndex + 1);
    }
  });
}

/* ==========================================================================
   5. BOTÃO DE COPIAR EMAIL NA PÁGINA STAGE (infos.html)
   ========================================================================== */
function initStageActions() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  const email = copyBtn.dataset.email || "matiastavernier@gmail.com";

  copyBtn.addEventListener("click", async () => {
    const dict = TRANSLATIONS[getSavedLang()] || TRANSLATIONS.fr;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = dict.stage_copied_btn;
      setTimeout(() => {
        const currentDict = TRANSLATIONS[getSavedLang()] || TRANSLATIONS.fr;
        copyBtn.textContent = currentDict.stage_copy_btn;
      }, 2200);
    } catch (_) {
      copyBtn.textContent = email;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInfiniteCarousel();
  initProjectGalleryAndLightbox();
  initStageActions();
  initLanguageSwitcher();
});
