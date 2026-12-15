// 1. TABS OVERVIEW / POST-MORTEM NOS PROJETOS
document.querySelectorAll('.tab-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.project-card');
    const targetId = button.getAttribute('data-target');

    card.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
    card.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.remove('active'));

    button.classList.add('active');
    document.getElementById(targetId).classList.add('active');
  });
});

// 2. BOTÃO COPIAR EMAIL
const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    const email = copyBtn.getAttribute('data-email');
    navigator.clipboard.writeText(email).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = '✓ EMAIL COPIED TO CLIPBOARD';
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 2200);
    });
  });
}

// 3. SELETOR DE IDIOMA (EN / FR / PT)
const translations = {
  en: {
    ticker: 'AVAILABLE FOR INTERNSHIP // FEB 2027 (64 WORKING DAYS) // FRANCE & PORTUGAL // GAME PROGRAMMING & INTERACTIVE WEB',
    nav_exp: 'EXPERIENCE',
    nav_work: 'PROJECTS',
    nav_stack: 'STACK',
    nav_contact: 'CONTACT',
    hero_status: '● OPEN TO STUDIO INTERNSHIPS',
    hero_role: 'GAMEPLAY PROGRAMMER // LEVEL DESIGNER // INTERACTIVE WEB',
    hero_bio: 'Multimedia undergraduate focused on Unity (C#) gameplay systems, level pacing, and responsive front-end interfaces. Looking for a 64-working-day studio internship starting February 2027 in France or Portugal.',
    btn_work: 'EXPLORE PROJECTS →',
    btn_hire: 'GET IN TOUCH',
    stat_exp: '~5 Months Game Studio Internship',
    stat_avail: 'February 2027 (64 Working Days)',
    exp_title: 'INDUSTRY TRACK RECORD',
    exp_role: 'Game Development Intern — Game Studio',
    exp_desc: 'Contributed directly to the production and development of an upcoming commercial title. Collaborated within a multidisciplinary team following studio workflows, version control standards, and iterative gameplay testing. Visuals and source code remain confidential prior to official release.',
    proj_title: 'GAMES & INTERACTIVE SYSTEMS',
    tab_overview: 'OVERVIEW & CODE',
    tab_postmortem: 'POST-MORTEM',
    p1_role: 'Role: Lead Level Designer, Puzzle & Systems Programmer, Co-Writer',
    p1_desc: 'Atmospheric exploration game set on a mystical island with three giant towers and multiple endings driven by player exploration. Designed 100% of the level layout and programmed three distinct puzzle systems: a multi-tier tower alignment puzzle, a logic/math puzzle, and a laser-routing puzzle.',
    p1_pm: 'Retrospective: Built earlier in my degree; player traversal mechanics (climbing and tree-cutting) were scoped out due to team bottlenecks. Today, I would decouple puzzle triggers using event-driven C# ScriptableObjects and refine player movement feel before scaling level size.',
    p2_role: 'Role: Gameplay Programmer, Level Designer, Audio Integrator',
    p2_desc: '2.5D/3D simulation game where a prototype robot undergoes urban recycling tests across simulated environments (lab tutorial, beach, street, house). Programmed core gameplay mechanics, level progression, and full sound implementation.',
    p2_pm: 'Retrospective: The inventory module (owned by a teammate) remained incomplete, allowing level progression without enforcing waste-sorting validation. Today, I would implement clear interface contracts (ICollectible / IInventory) so core game loops remain testable independently.',
    p3_title: 'AZULEJOS — INTERACTIVE WEB',
    p3_role: 'Role: UI/UX Designer & Front-End Developer',
    p3_desc: 'End-to-end web design and implementation inspired by traditional Portuguese tilework. Built from initial wireframes and visual mockups in Figma into a clean, structured front-end codebase.',
    p4_title: 'BRANCHING NARRATIVE SYSTEM',
    p4_role: 'Role: Sole Programmer',
    p4_desc: 'Engineered the complete decision-tree logic for an interactive text-based narrative game, tracking player choices across scenes to dynamically compute multiple story outcomes.',
    skills_title: 'TECHNICAL ARSENAL',
    footer_badge: 'FEBRUARY 2027 INTERNSHIP',
    footer_title: "LET'S BUILD SOMETHING PLAYABLE.",
    footer_sub: 'Available for a 64-working-day internship in France or Portugal starting February 2027.'
  },
  fr: {
    ticker: 'DISPONIBLE POUR STAGE // FÉV 2027 (64 JOURS OUVRÉS) // FRANCE & PORTUGAL // PROGRAMMATION JEUX & WEB INTERACTIF',
    nav_exp: 'EXPÉRIENCE',
    nav_work: 'PROJETS',
    nav_stack: 'COMPÉTENCES',
    nav_contact: 'CONTACT',
    hero_status: '● RECHERCHE STAGE EN STUDIO',
    hero_role: 'PROGRAMMEUR GAMEPLAY // LEVEL DESIGNER // WEB INTERACTIF',
    hero_bio: 'Étudiant en Multimédia spécialisé dans les systèmes de gameplay Unity (C#), le level design et le développement front-end. Recherche un stage de 64 jours ouvrés dès février 2027 en France ou au Portugal.',
    btn_work: 'VOIR LES PROJETS →',
    btn_hire: 'ME CONTACTER',
    stat_exp: '~5 Mois de Stage en Studio de Jeux',
    stat_avail: 'Février 2027 (64 Jours Ouvrés)',
    exp_title: 'EXPÉRIENCE EN STUDIO',
    exp_role: 'Stagiaire Développement de Jeux — Studio de Jeux Vidéo',
    exp_desc: 'Contribution directe au développement d’un jeu commercial à paraître. Travail au sein d’une équipe pluridisciplinaire selon les méthodes de production en studio, gestion de versions et tests itératifs. Visuels et code source confidentiels (NDA) avant la sortie officielle.',
    proj_title: 'JEUX & SYSTÈMES INTERACTIFS',
    tab_overview: 'APERÇU & CODE',
    tab_postmortem: 'POST-MORTEM',
    p1_role: 'Rôle : Lead Level Designer, Programmeur Puzzles & Systèmes, Co-scénariste',
    p1_desc: 'Jeu d’exploration atmosphérique sur une île mystique avec trois tours géantes et plusieurs fins selon l’exploration. Conception de 100 % du level design et programmation de trois puzzles distincts (alignement sur 3 niveaux, logique mathématique et réflexion de lasers).',
    p1_pm: 'Rétrospective : Projet réalisé plus tôt dans mon cursus ; certaines mécaniques du personnage (escalade, coupe d’arbres) ont été retirées suite à des retards d’équipe. Aujourd’hui, je découplerais les déclencheurs via des ScriptableObjects C# événementiels.',
    p2_role: 'Rôle : Programmeur Gameplay, Level Designer, Intégration Audio',
    p2_desc: 'Jeu de simulation 2.5D/3D où un robot passe des tests de recyclage urbain dans plusieurs environnements (laboratoire, plage, rue, maison). Programmation des mécaniques principales, progression des niveaux et intégration sonore complète.',
    p2_pm: 'Rétrospective : Le système d’inventaire (confié à un coéquipier) est resté incomplet, permettant de passer les niveaux sans valider le tri. Aujourd’hui, je définirais des interfaces C# strictes pour isoler et tester chaque boucle de gameplay.',
    p3_title: 'AZULEJOS — WEB INTERACTIF',
    p3_role: 'Rôle : Designer UI/UX & Développeur Front-End',
    p3_desc: 'Conception et développement complet d’un site inspiré des azulejos portugais, des maquettes sur Figma jusqu’à l’intégration front-end.',
    p4_title: 'MOTEUR NARRATIF À CHOIX',
    p4_role: 'Rôle : Programmeur Unique',
    p4_desc: 'Développement complet de l’arbre décisionnel d’un jeu narratif textuel, enregistrant les choix du joueur pour générer dynamiquement différentes fins.',
    skills_title: 'ARSENAL TECHNIQUE',
    footer_badge: 'STAGE FÉVRIER 2027',
    footer_title: 'CRÉONS QUELQUE CHOSE DE JOUABLE.',
    footer_sub: 'Disponible pour un stage de 64 jours ouvrés en France ou au Portugal à partir de février 2027.'
  },
  pt: {
    ticker: 'DISPONÍVEL PARA ESTÁGIO // FEV 2027 (64 DIAS ÚTEIS) // FRANÇA & PORTUGAL // PROGRAMAÇÃO DE JOGOS & WEB INTERATIVA',
    nav_exp: 'EXPERIÊNCIA',
    nav_work: 'PROJETOS',
    nav_stack: 'STACK',
    nav_contact: 'CONTACTO',
    hero_status: '● DISPONÍVEL PARA ESTÁGIO',
    hero_role: 'GAMEPLAY PROGRAMMER // LEVEL DESIGNER // WEB INTERATIVA',
    hero_bio: 'Estudante de Multimédia focado em sistemas de gameplay em Unity (C#), level design e interfaces web responsivas. Procuro estágio curricular de 64 dias úteis a partir de fevereiro de 2027 em França ou Portugal.',
    btn_work: 'VER PROJETOS →',
    btn_hire: 'ENTRAR EM CONTACTO',
    stat_exp: '~5 Meses de Estágio em Estúdio de Jogos',
    stat_avail: 'Fevereiro 2027 (64 Dias Úteis)',
    exp_title: 'EXPERIÊNCIA PROFISSIONAL',
    exp_role: 'Estagiário de Desenvolvimento de Jogos — Empresa de Videojogos',
    exp_desc: 'Contributo direto no desenvolvimento de um título comercial ainda por lançar. Trabalho integrado numa equipa multidisciplinar seguindo fluxos de produção reais, controlo de versões e testes iterativos. Visuais e código protegidos por confidencialidade (NDA).',
    proj_title: 'JOGOS & SISTEMAS INTERATIVOS',
    tab_overview: 'VISÃO GERAL',
    tab_postmortem: 'POST-MORTEM',
    p1_role: 'Papel: Lead Level Designer, Programador de Puzzles & Sistemas, Co-argumentista',
    p1_desc: 'Jogo de exploração atmosférica numa ilha mística com três torres gigantes e múltiplos finais consoante a exploração. Desenho de 100% do level design e programação de três puzzles distintos (alinhamento em 3 níveis, lógica matemática e reflexão de lasers).',
    p1_pm: 'Retrospetiva: Projeto feito numa fase inicial do curso; mecânicas de escalada e corte de árvores ficaram de fora por limitações de equipa. Hoje, separaria os eventos dos puzzles com ScriptableObjects em C# e refinaria o movimento antes de escalar os níveis.',
    p2_role: 'Papel: Programador de Gameplay, Level Designer, Integração de Som',
    p2_desc: 'Jogo de simulação 2.5D/3D onde um robô é testado em cenários de reciclagem urbana (laboratório, praia, rua, casa). Programação das mecânicas principais, progressão de níveis e implementação completa do áudio.',
    p2_pm: 'Retrospetiva: O sistema de inventário (a cargo de um colega) ficou incompleto, permitindo avançar sem validar a recolha. Hoje, criaria interfaces C# bem definidas para testar o loop principal de forma independente.',
    p3_title: 'AZULEJOS — WEB INTERATIVA',
    p3_role: 'Papel: Designer UI/UX & Programador Front-End',
    p3_desc: 'Conceção completa de um website inspirado na azulejaria portuguesa, desde os protótipos no Figma até à implementação final em HTML, CSS e JavaScript.',
    p4_title: 'SISTEMA DE NARRATIVA RAMIFICADA',
    p4_role: 'Papel: Programador Único',
    p4_desc: 'Programação integral da árvore de decisões de um jogo narrativo escrito, registando as escolhas do jogador ao longo da história para calcular diferentes finais.',
    skills_title: 'ARSENAL TÉCNICO',
    footer_badge: 'ESTÁGIO FEVEREIRO 2027',
    footer_title: 'VAMOS CONSTRUIR ALGO JOGÁVEL.',
    footer_sub: 'Disponível para estágio de 64 dias úteis em França ou Portugal a partir de fevereiro de 2027.'
  }
};

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
  });
});
