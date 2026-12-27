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
    stage_duration: "64 JOURS OUVRÉS",
    stage_disciplines: "UNITY / C# · GAMEPLAY PROGRAMMER · LEVEL DESIGN · WEB INTERACTIF",
    stage_about_kicker: "À PROPOS",
    stage_about_p1: "Étudiant en licence de Multimédia à FMAD (Porto) après un diplôme technique supérieur en Design de Jeux et Animation Digitale, je me concentre sur la programmation gameplay sous Unity/C#, le level design et le développement web front-end (HTML, CSS, JavaScript, Figma). J’aime autant structurer la logique d’un jeu que soigner l’interface et l’expérience utilisateur.",
    stage_about_p2: "Trilingue en français, portugais et anglais, j’accorde une attention particulière à la clarté des mécaniques, à la lisibilité des interfaces et à la collaboration entre pôles techniques et créatifs.",
    stage_goal_kicker: "OBJECTIF",
    stage_goal_p1: "Je recherche un stage curriculaire de 64 jours ouvrés à partir de février 2027, en France ou au Portugal, au sein d’un studio de jeux vidéo ou d’une équipe de création d’expériences interactives.",
    stage_exp_kicker: "EXPÉRIENCE",
    stage_exp_p1: "Stage de 5 mois en studio de jeux vidéo éducatifs (QA puis programmation Unity/C# sur des templates d’activités interactives), complété par des projets de jeux 3D et 2.5D, une fiction interactive à embranchements et la création d’un site web complet de la maquette Figma au code.",
    stage_cv_btn: "CV (PDF) ↗",
    stage_copy_btn: "COPIER L’EMAIL",
    stage_copied_btn: "EMAIL COPIÉ ✓",

    studio_title: "STUDIO DE JEUX",
    studio_p1: "Réalisé entre février et juillet 2024 dans le cadre de ma formation supérieure en Design de Jeux et Animation Digitale (ESMAD), ce stage de cinq mois s’est déroulé au sein d’un studio de développement de jeux vidéo éducatifs, sur des productions soumises à un accord de confidentialité. J’y ai intégré le pipeline quotidien d’une équipe pluridisciplinaire réunissant développeurs, artistes, designers, équipe audio et pédagogues.",
    studio_p2: "J’ai d’abord occupé le rôle de Game Tester (QA) afin de repérer, catégoriser et documenter les bugs au fil des builds, avant de passer à la programmation sous Unity et C# (Visual Studio, GitHub) tout en participant aux réunions hebdomadaires de Game Design (GDD). J’ai notamment conçu trois templates modulaires d’activités interactives pensés pour être facilement repris par l’équipe, en prenant en charge l’architecture du code, l’UI accessible à un jeune public ainsi que l’intégration d’un grand volume d’animations.",
    studio_p3: "Cette première véritable immersion professionnelle m’a fait progresser très rapidement en programmation C#, en structuration d’interfaces et en gestion d’outils collaboratifs. Elle m’a aussi permis de découvrir concrètement les exigences du travail en studio, la communication entre pôles techniques et créatifs, ainsi que l’importance de concevoir un code propre et maintenable pour d’autres développeurs.",
    studio_retro: "Avec le recul, cette expérience m’a surtout appris l’importance de la priorisation et de la planification en amont. Sur ma dernière mission, passer trop de temps sur un détail d’interface non bloquant m’a empêché de boucler l’intégralité du module dans les délais ; aujourd’hui, je sécurise d’abord l’architecture et les mécaniques cœur avant de passer au polish.",

    spectraland_title: "SPECTRALAND",
    spectraland_p1: "Développé en 2024 durant ma deuxième année de CTeSP en Design de Jogos e Animação Digital (DJAD, l'équivalent d'un cursus professionnel), SpectraLand est un jeu à la troisième personne en semi-monde ouvert. On y suit une jeune femme qui a tragiquement perdu son compagnon et prête à tout pour le revoir ou le ramener à la vie, elle se rend sur une île magique découverte dans le livre qu'il lui a laissé. Sur place, elle doit résoudre trois énigmes pour activer les trois grandes tours et atteindre le dénouement. Le jeu propose une bonne et une mauvaise fin, il faut donc explorer attentivement la carte à la recherche de souvenirs et d'indices (flashbacks de leur histoire) pour comprendre les causes de sa disparition et de leur séparation.",
    spectraland_p2: "Dans ce projet, j'ai assuré l'intégralité du level design ainsi que toute la programmation des énigmes. Même si leur concept a été réfléchi en groupe, j'ai codé chaque mécanique moi-même. Un premier puzzle où il faut aligner trois petits totems à la bonne hauteur grâce à des indices cachés, un deuxième basé sur la logique mathématique où il faut équilibrer les valeurs de chaque côté pour réveiller la tour, et un dernier puzzle de lasers où l'on oriente de petites tours réfléchissantes afin de tracer un chemin jusqu'à la troisième tour. Une fois activées, un autel s'élève et permet d'ouvrir le livre pour déclencher la bonne ou la mauvaise fin, selon les collectibles récupérés sur la carte. Pour le level design, j'ai assemblé des modèles fournis par mon équipe ainsi que des assets issus de bibliothèques en ligne afin de créer une île divisée en plusieurs biomes, chaque tour possédant sa propre ambiance, dans l'idée d'un jeu narratif au rythme calme centré sur l'exploration et la réflexion. Pour la partie programmation, je me suis aidé de l'IA comme simple outil d'assistance afin de faciliter l'implémentation, toute la conception et la logique restant réalisées par mes soins.",
    spectraland_p3: "Ma plus grande difficulté a été le level design. J'étais encore débutant et c'était la première fois que je devais concevoir un environnement organique et naturel. L'absence de plan précis sur la structure voulue par le groupe m'a obligé à construire une grande partie de l'île à l'instinct, et certains modèles ne facilitaient pas l'intégration. Côté programmation, mon code manquait encore de structure et d'optimisation, ce qui rendait parfois difficile le fait de s'y retrouver pour modifier ou corriger une ligne précise. Ce fût une expérience qui m'a poussé à m'adapter et m'a beaucoup appris sur l'importance de l'organisation.",
    spectraland_retro: "Aujourd'hui, j'aborderais le level design de manière plus efficace, avec un plan clair, de meilleurs outils, davantage d'images de référence, plus d'attention aux détails et une communication plus poussée avec l'équipe. Pour les puzzles, je rendrais le code plus modulaire et mieux structuré, et j'optimiserais nettement mieux les performances (FPS) puisque malgré son style low-poly, le jeu reste assez lourd graphiquement.",

    ecolab_title: "ECOMPLEX",
    ecolab_p1: "Développé en 2023 durant ma première année de CTeSP, Ecomplex se déroule dans un futur proche et propose une approche en 2.5D qui combine des décors en 3D avec un personnage en 2D. On y incarne un prototype de robot soumis à une série de tests pour déterminer s'il est apte à intégrer la société. Pour réussir l'évaluation, il doit nettoyer les déchets dans différents environnements, comme une maison, une rue avec un passage piéton ou une plage, puis les recycler dans les bons conteneurs. Le jeu accorde une grande place à la narration autour du thème imposé du recyclage, avec la voix d'un vieil homme qui accompagne le joueur tout au long de l'aventure comme s'il supervisait une expérience en laboratoire.",
    ecolab_p2: "Sur ce projet, j'ai été chargé de l'intégralité du level design et de toutes les mécaniques de jeu sous Unity, sans intervenir sur la partie graphique ou la modélisation. J'ai également programmé l'interface utilisateur et les menus, intégré les voix ainsi que le tutoriel, la seule partie Unity dont je ne m'occupais pas concernant le personnage et le système d'inventaire. J'ai ainsi conçu quatre niveaux distincts. Un premier niveau tutoriel pour apprendre les bases et poser le contexte de l'histoire, un deuxième dans une maison, un troisième reproduisant une rue avec un pont qui s'ouvre et se ferme au rythme d'un feu pour simuler les passages piétons et la circulation, et un dernier sur une plage avec un temps limité par la montée des eaux. Pour la partie programmation, je me suis aidé de l'IA comme simple outil d'assistance afin de faciliter l'implémentation, toute la conception et la logique restant réalisées par mes soins.",
    ecolab_p3: "Comme il s'agissait de mon tout premier projet sur Unity, j'ai dû faire face à pas mal de difficultés générales liées à la découverte du moteur, et tout particulièrement à l'optimisation puisque je n'y connaissais encore rien et que le jeu est vite devenu assez lourd. La coordination au sein du groupe a aussi été compliquée. La partie dédiée au personnage et à l'inventaire n'ayant pas été finalisée, le robot peut se déplacer dans les niveaux mais ne peut ni aspirer ni trier les déchets, ce qui empêche de jouer au jeu dans son intégralité. Nous avons donc permis au joueur de parcourir librement les niveaux les uns après les autres, sans véritable fin sur le dernier, ce qui reste assez frustrant car le projet avait tout pour être complet.",
    ecolab_retro: "Aujourd'hui, je construirais le level design de manière beaucoup plus propre et structurée, car il était assez confus avec des modèles séparés et mal organisés. Je prendrais également le temps d'optimiser le jeu dès le début du développement, et je m'assurerais d'avoir un meilleur suivi en équipe pour finaliser le système d'inventaire et pouvoir livrer un jeu jouable du début à la fin.",

    azulejos_title: "AZULEJO DIGITAL FEST",
    azulejos_p1: "Développé en 2026 durant ma deuxième année de licence en Multimédia, Azulejo Digital Fest est un projet dont l'objectif était de concevoir et développer un site web en partant de zéro. Le thème imposé consistait à imaginer un site événementiel destiné à promouvoir notre faculté ainsi que les projets des étudiants. Comme l'exercice portait avant tout sur la conception visuelle et l'intégration, les textes présents sur le site sont des placeholders accompagnés d'images d'illustration qui servent uniquement à habiller la mise en page.",
    azulejos_p2: "Pour ce projet, j'ai construit l'ensemble du site de A à Z en commençant par la création d'une identité visuelle complète sur Figma. Je voulais m'inspirer de l'univers de Porto tout en gardant un rendu simple et épuré, et l'esthétique des azulejos s'est vite imposée comme le compromis idéal. J'ai conçu plusieurs onglets et pages différentes sur la maquette, puis j'ai tout intégré moi-même uniquement en HTML et CSS, sans utiliser de JavaScript. Pour la partie code, je me suis appuyé sur l'IA comme simple outil d'accompagnement afin de faciliter l'implémentation, tandis que toute la réflexion, la direction artistique et la structure du site viennent entièrement de moi.",
    azulejos_p3: "Ma principale difficulté a été la prise en main de Figma. C'était la toute première fois que j'utilisais ce logiciel et j'ai dû apprendre son fonctionnement de zéro au fil du projet. Trouver des idées originales et cohérentes pour habiller un site entier représentait aussi un vrai défi, mais c'est justement ce qui a rendu l'exercice intéressant et formateur.",

    narrative_title: "LE SECRET DU VILLAGE",
    narrative_p1: "Réalisé en 2025 lors de ma deuxième année de licence, Le Secret du Village est une fiction interactive d’horreur psychologique où chaque choix influe sur la suite de l’aventure et ses fins multiples. Le joueur incarne un homme amnésique qui, guidé par des indices reliant la mystérieuse « Famille Woods » à dix ans d’accidents sur une route isolée, s’enfonce dans une maison abandonnée avant d’être pris en chasse par son propriétaire.",
    narrative_p2: "En charge de l’ensemble de la programmation sous Twine/SugarCube (HTML, CSS et JavaScript), avec le soutien de l’IA pour accélérer certains scripts et systèmes techniques, j’ai structuré toute l’arborescence narrative sur 4 chapitres. J’ai également développé les mécaniques de survie (vie, santé mentale, peur, fatigue), l’inventaire interactif (lampe torche, couteau, bandages), les séquences sous pression ainsi que l’intégration sonore, tout en travaillant en étroite symbiose avec la designer du groupe pour unir interface, ambiance visuelle et récit.",
    narrative_p3: "Si la programmation pure est restée accessible, le véritable défi a été l’architecture en arbre : sans organisation rigoureuse, les embranchements deviennent vite confus. Ce projet m’a demandé une coordination constante avec mes coéquipiers afin de maintenir une narration unifiée et garantir que chaque chemin mène de façon cohérente aux mêmes fins.",
    narrative_retro: "Réalisé en 2025 ; avec le recul, je retravaillerais avant tout le scénario et son dénouement. Nous avions initialement prévu une aventure beaucoup plus longue, mais par excès d’ambition face aux délais, nous avons dû couper l’histoire en plein milieu, ce qui rend la fin actuelle assez abrupte. Aujourd’hui, je cadrerais le scope dès le départ pour offrir un arc narratif complet et pleinement abouti."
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
    stage_disciplines: "UNITY / C# · GAMEPLAY PROGRAMMER · LEVEL DESIGN · WEB INTERATIVA",
    stage_about_kicker: "SOBRE MIM",
    stage_about_p1: "Estudante na licenciatura em Multimédia na FMAD (Porto), após concluir o CTeSP em Design de Jogos e Animação Digital, foco-me na programação de gameplay em Unity/C#, level design e desenvolvimento web front-end (HTML, CSS, JavaScript, Figma). Gosto tanto de estruturar a lógica de um jogo como de cuidar da interface e da experiência do utilizador.",
    stage_about_p2: "Trilingue em português, francês e inglês, dou especial atenção à clareza das mecânicas, à legibilidade das interfaces e à colaboração entre equipas técnicas e criativas.",
    stage_goal_kicker: "OBJETIVO",
    stage_goal_p1: "Procuro um estágio curricular de 64 dias úteis a partir de fevereiro de 2027, em França ou em Portugal, integrado num estúdio de videojogos ou numa equipa de criação de experiências interativas.",
    stage_exp_kicker: "EXPERIÊNCIA",
    stage_exp_p1: "Estágio de 5 meses num estúdio de videojogos educativos (QA e programação Unity/C# no desenvolvimento de templates de atividades interativas), complementado por projetos de jogos 3D e 2.5D, uma ficção interativa ramificada e um website completo do protótipo no Figma ao código.",
    stage_cv_btn: "CV (PDF) ↗",
    stage_copy_btn: "COPIAR EMAIL",
    stage_copied_btn: "EMAIL COPIADO ✓",

    studio_title: "ESTÚDIO DE JOGOS",
    studio_p1: "Realizado entre fevereiro e julho de 2024 no âmbito do CTeSP em Design de Jogos e Animação Digital (ESMAD), este estágio de cinco meses decorreu num estúdio de desenvolvimento de videojogos educativos, em produções sujeitas a acordo de confidencialidade. Integrei o pipeline diário de uma equipa multidisciplinar composta por programadores, artistas, designers, áudio e professores.",
    studio_p2: "Comecei na função de Game Tester (QA) para identificar, classificar e documentar bugs ao longo das várias builds, passando depois para a programação em Unity e C# (Visual Studio, GitHub), enquanto acompanhava as reuniões semanais de Game Design (GDD). Desenvolvi três templates modulares de atividades interativas preparados para serem facilmente reutilizados pela equipa, assegurando a arquitetura do código, a UI acessível a um público mais jovem e a integração de um grande volume de animações.",
    studio_p3: "Esta primeira verdadeira imersão profissional permitiu-me evoluir rapidamente na programação em C#, na estruturação de interfaces e no trabalho com ferramentas colaborativas. Deu-me também uma visão concreta das exigências de um estúdio, da comunicação entre áreas técnicas e criativas e da importância de escrever código limpo e sustentável para outros programadores.",
    studio_retro: "Em retrospetiva, esta experiência ensinou-me sobretudo a importância de priorizar tarefas e planear a arquitetura desde o início. No último módulo, dedicar demasiado tempo a um detalhe de interface não urgente impediu-me de o concluir a 100% dentro do prazo; hoje foco-me primeiro nas mecânicas essenciais e na estrutura antes de avançar para o polimento.",

    spectraland_title: "SPECTRALAND",
    spectraland_p1: "Desenvolvido em 2024 durante o meu segundo ano no CTeSP de Design de Jogos e Animação Digital (DJAD), SpectraLand é um jogo na terceira pessoa em semi-mundo aberto. Acompanhamos uma jovem que perdeu o namorado de forma trágica e, disposta a tudo para o voltar a ver ou trazê-lo de volta à vida, parte para uma ilha mágica sobre a qual leu no livro que ele deixou. Ao chegar à ilha, terá de resolver três puzzles para ativar as três grandes torres e desvendar o desfecho. O jogo conta com um final bom e um final mau, sendo necessário explorar bem o mapa para encontrar todos os segredos e flashbacks da sua história, de modo a compreender o que levou à morte dele e à separação dos dois.",
    spectraland_p2: "Neste projeto, fiquei responsável por todo o level design e pela programação integral dos puzzles. Embora as mecânicas tenham sido pensadas em grupo, programei tudo sozinho. Um primeiro puzzle onde é preciso alinhar três pequenos totens à altura certa com base em pistas escondidas, um segundo de lógica matemática onde é necessário equilibrar os números de cada lado para despertar a torre, e um terceiro puzzle de lasers em que se orientam pequenas torres refletoras para criar um percurso até ativar a última torre. No final, um altar ergue-se para abrir o livro e desbloquear o final bom ou mau, consoante os colecionáveis recolhidos pelo mapa. Para o level design, utilizei modelos criados pelo grupo e recursos de bibliotecas online, com o objetivo de construir uma ilha com diferentes biomas, dando a cada torre uma atmosfera própria, num jogo narrativo de ritmo mais calmo focado na exploração e nos puzzles. Na parte de programação, recorri à IA apenas como ferramenta de apoio para facilitar a implementação, mantendo toda a conceção e lógica da minha autoria.",
    spectraland_p3: "A minha maior dificuldade foi o level design. Ainda era iniciante e foi a primeira vez que tive de criar um ambiente orgânico e natural. A falta de um plano bem definido pelo grupo sobre a estrutura da ilha obrigou-me a construir grande parte do mapa de forma improvisada, e alguns modelos não facilitavam a integração. Ao nível do código, a minha implementação ainda era pouco otimizada e algo desorganizada, o que dificultava por vezes encontrar uma linha específica ou navegar pelos scripts. Foi uma experiência que me obrigou a adaptar-me e me ensinou muito sobre a importância da organização.",
    spectraland_retro: "Hoje em dia, abordaria o level design de forma mais eficaz, com um plano claro, melhores ferramentas, mais imagens de referência, maior atenção aos detalhes e mais comunicação com a equipa. Quanto aos puzzles, escreveria um código mais modular e organizado, e otimizaria muito melhor o desempenho (FPS), já que, apesar de ser um jogo low-poly, continua bastante pesado a nível gráfico.",

    ecolab_title: "ECOMPLEX",
    ecolab_p1: "Desenvolvido em 2023 durante o meu primeiro ano de CTeSP, Ecomplex passa-se num futuro próximo e apresenta uma abordagem em 2.5D que combina cenários em 3D com uma personagem em 2D. Assumimos o papel de um protótipo de robô submetido a uma série de testes para avaliar se está apto a integrar a sociedade. Para passar na avaliação, tem de limpar o lixo em vários ambientes, como uma casa, uma rua com passadeira ou uma praia, e reciclá-lo nos contentores corretos. O jogo dá grande destaque à narrativa em torno do tema imposto da reciclagem, com a voz de um senhor mais velho a guiar o jogador ao longo da experiência, como se estivesse a acompanhar um teste de laboratório.",
    ecolab_p2: "Neste projeto, fiquei responsável por todo o level design e por todas as mecânicas de jogo em Unity, sem intervir na parte gráfica nem na modelação. Programei também a interface e os menus, e tratei da implementação das vozes e do tutorial, sendo que a única parte em Unity fora da minha responsabilidade dizia respeito à personagem e ao sistema de inventário. Criei assim quatro níveis diferentes. Um primeiro nível de tutorial para aprender as bases e perceber o contexto da história, um segundo dentro de uma casa, um terceiro que simula uma rua com uma ponte que abre e fecha ao ritmo de um semáforo para recriar as passadeiras e o trânsito, e um último numa praia com tempo limitado devido à subida da maré. Na parte de programação, recorri à IA apenas como ferramenta de apoio para facilitar a implementação, mantendo toda a conceção e lógica da minha autoria.",
    ecolab_p3: "Por ter sido o meu primeiro projeto de jogo em Unity, enfrentei várias dificuldades gerais ligadas à aprendizagem do motor, e em especial na otimização, já que ainda não tinha qualquer experiência na área e o jogo acabou por ficar bastante pesado. A comunicação e a coordenação em grupo também foram complicadas. Como a parte dedicada à personagem e ao inventário não foi concluída, o robô consegue mover-se pelos níveis mas não aspira nem separa o lixo, impedindo que o jogo seja jogável na íntegra. Acabámos por permitir que o jogador percorra os níveis uns a seguir aos outros, sem um verdadeiro final no último, o que continua a ser frustrante tendo em conta que o projeto tinha tudo para ficar bastante completo.",
    ecolab_retro: "Hoje em dia, construiria o level design de uma forma muito mais limpa e estruturada, já que ficou bastante confuso e feito com modelos separados e mal organizados. Também dedicaria tempo à otimização desde o início do desenvolvimento e garantiria um melhor acompanhamento em equipa para concluir o sistema de inventário e entregar um jogo jogável do início ao fim.",

    azulejos_title: "AZULEJO DIGITAL FEST",
    azulejos_p1: "Desenvolvido em 2026 durante o meu segundo ano da licenciatura em Multimédia, Azulejo Digital Fest é um projeto cujo objetivo era conceber e desenvolver um site de raiz. O tema proposto consistia em criar um site de eventos para divulgar a nossa faculdade e promover os projetos dos estudantes. Como o exercício se focava sobretudo na conceção visual e na integração, os textos presentes no site são placeholders acompanhados de imagens ilustrativas usadas apenas para compor o layout.",
    azulejos_p2: "Neste projeto, construí todo o site do zero, começando pela criação de uma identidade visual completa no Figma. Queria inspirar-me na estética do Porto mantendo um aspeto simples e limpo, e os azulejos revelaram-se o equilíbrio perfeito para essa abordagem. Criei vários separadores e páginas diferentes no protótipo e, de seguida, passei tudo para HTML e CSS, sem recorrer a JavaScript. Na parte de programação, utilizei a IA apenas como ferramenta de apoio para facilitar a implementação, sendo toda a conceção, direção visual e construção do site inteiramente da minha autoria.",
    azulejos_p3: "A minha maior dificuldade foi aprender a trabalhar no Figma. Era a primeira vez que utilizava a ferramenta e tive de aprender tudo do zero ao longo do projeto. Encontrar ideias únicas e originais para estruturar um site inteiro também foi bastante desafiante, mas acabou por tornar o processo muito enriquecedor.",
    
    narrative_title: "O SEGREDO DA VILA",
    narrative_p1: "Realizado em 2025 no 2.º ano de licenciatura, O Segredo da Vila é uma ficção interativa de terror psicológico em que cada decisão influencia o rumo da história e os seus múltiplos finais. O jogador assume o papel de um homem amnésico que, guiado por pistas que ligam a misteriosa «Família Woods» a dez anos de acidentes numa estrada isolada, entra numa casa abandonada antes de ser perseguido pelo seu proprietário.",
    narrative_p2: "Responsável por toda a programação em Twine/SugarCube (HTML, CSS e JavaScript), com o apoio de IA para agilizar determinados scripts e sistemas técnicos, estruturei toda a árvore narrativa ao longo de 4 capítulos. Criei ainda as mecânicas de sobrevivência (vida, sanidade, medo e fadiga), o inventário interativo (lanterna, faca, ligaduras), sequências sob pressão e a integração sonora, coordenando-me em estreita simbiose com a designer do grupo para alinhar interface, atmosfera visual e narrativa.",
    narrative_p3: "Embora a programação em si não tenha sido o maior obstáculo, o grande desafio foi organizar toda a estrutura em árvore, que facilmente se torna confusa sem método rigoroso. Este projeto exigiu uma coordenação constante com os colegas para alinhar a história e assegurar que todas as ramificações conduzissem de forma coerente aos mesmos finais.",
    narrative_retro: "Realizado em 2025; em retrospetiva, mudaria sobretudo a história e o seu desfecho. Tínhamos planeado um jogo muito mais longo, mas fomos demasiado ambiciosos para o prazo disponível e acabámos por cortar a narrativa a meio, o que torna o final bastante abrupto. Hoje definiria um âmbito mais realista desde o início para entregar um arco narrativo completo e bem fechado."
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
    stage_disciplines: "UNITY / C# · GAMEPLAY PROGRAMMER · LEVEL DESIGN · INTERACTIVE WEB",
    stage_about_kicker: "ABOUT ME",
    stage_about_p1: "Multimedia undergraduate student at ESMAD (Porto) with a prior Higher Technical Degree in Game Design and Digital Animation, I focus on Unity/C# gameplay programming, level design, and front-end web development (HTML, CSS, JavaScript, Figma). I enjoy building solid game logic just as much as crafting clear UI and user experiences.",
    stage_about_p2: "Trilingual in French, Portuguese, and English, I pay close attention to mechanical clarity, readable interfaces, and smooth collaboration between technical and creative teams.",
    stage_goal_kicker: "OBJECTIVE",
    stage_goal_p1: "I am seeking a 64-working-day curricular internship starting in February 2027, in France or Portugal, within a video game studio or an interactive experience creation team.",
    stage_exp_kicker: "EXPERIENCE",
    stage_exp_p1: "5-month internship at an educational video game studio (QA followed by Unity/C# programming on modular interactive activity templates), complemented by 3D and 2.5D game prototypes, a branching interactive fiction project, and a full web project built from Figma mockups to code.",
    stage_cv_btn: "CV (PDF) ↗",
    stage_copy_btn: "COPY EMAIL",
    stage_copied_btn: "EMAIL COPIED ✓",

    studio_title: "GAME STUDIO",
    studio_p1: "Completed between February and July 2024 as part of my Higher Technical Course in Game Design and Digital Animation (ESMAD), this five-month internship took place at an educational video game development studio on commercial productions under a non-disclosure agreement. I joined the daily pipeline of a multidisciplinary team bringing together developers, artists, designers, audio specialists, and educators.",
    studio_p2: "I started out as a Game Tester (QA), identifying, categorizing, and documenting bugs across builds, before moving into Unity and C# programming (Visual Studio, GitHub) while attending weekly Game Design Document (GDD) meetings. I built three modular interactive activity templates designed to be seamlessly reused by the studio's developers, handling code architecture, youth-friendly UI design, and high-volume animation integration.",
    studio_p3: "This first real-world studio immersion dramatically accelerated my growth in C# programming, UI architecture, and collaborative workflows. It also gave me hands-on insight into studio production pipelines, cross-disciplinary communication between technical and creative teams, and the value of writing clean, maintainable code for other programmers.",
    studio_retro: "In hindsight, this internship taught me the importance of task prioritization and upfront architecture planning. On my final module, spending too much time on a non-blocking UI polish issue kept me from completing the entire prototype before the deadline; today, I lock down core mechanics and scalable architecture first before refining visual details.",
    
    spectraland_title: "SPECTRALAND",
    spectraland_p1: "Developed in 2024 during the second year of my CTeSP in Game Design and Digital Animation (DJAD, a higher-education vocational program), SpectraLand is a third-person semi-open-world game. It follows a young woman who tragically lost her partner and, willing to do anything to see him again or bring him back, travels to a magical island she read about in a book he left behind. Once on the island, she must solve three puzzles to activate the three great towers and reach the ending. The game features both a good and a bad ending, so players need to thoroughly explore the map for hidden flashbacks and clues to understand the cause of his death and their separation.",
    spectraland_p2: "On this project, I was responsible for all of the level design as well as programming every puzzle. While the puzzle concepts were brainstormed as a team, I coded all of them myself. A first puzzle where you align three small totems to the right heights using hidden clues, a second math-based puzzle requiring you to balance the numbers on each side to awaken the tower, and a third laser puzzle where you rotate small reflective towers to build a path and power up the final tower. At the end, an altar rises so the player can open the book and trigger either the good or bad ending, depending on the collectibles gathered across the map. For the level design, I combined 3D models provided by my teammates with online asset libraries to shape an island divided into distinct biomes, giving each tower its own vibe, with the goal of crafting a slower-paced narrative game centered on exploration and puzzles. On the programming side, I used AI strictly as an assistance tool to streamline implementation, while handling all of the design and logic myself.",
    spectraland_p3: "My biggest challenge was the level design. I was still a beginner, and it was my first time building an organic, natural-looking environment. Without a clear group plan for how the island should be laid out, I had to build much of it on the fly, and some of the models weren't easy to integrate. On the programming side, my code lacked structure and optimization, which sometimes made it hard to navigate the scripts or track down a specific line. It was an experience that pushed me to adapt and taught me a lot about the importance of staying organized.",
    spectraland_retro: "Today, I would approach the level design much more efficiently, using a clear plan, better tools, more reference images, closer attention to detail, and stronger communication with the team. For the puzzles, I would write cleaner, more modular code, and I would heavily optimize performance (FPS), since despite its low-poly art style, the game remains quite demanding graphically.",

    ecolab_title: "ECOMPLEX",
    ecolab_p1: "Developed in 2023 during the first year of my CTeSP, Ecomplex takes place in the near future and uses a 2.5D approach that blends 3D environments with a 2D character. You play as a prototype robot put through a series of tests to see whether it is ready to be integrated into society. To pass the evaluation, it must clean up waste across different settings, such as a house, a street with a crosswalk, and a beach, then recycle everything into the right bins. The game leans heavily on storytelling around the assigned theme of recycling, with the voice of an old man guiding the player throughout the experience as if he were monitoring a lab test.",
    ecolab_p2: "On this project, I was in charge of all the level design and every gameplay mechanic in Unity, without working on the art or 3D modeling. I also programmed the UI and menus, implemented the voice lines, and built the tutorial, with the only Unity tasks outside my role being the character systems and the inventory. I designed four distinct levels. A tutorial level to introduce the controls and the story's context, a second level set inside a house, a third simulating a street with a bridge that opens and closes according to a traffic light to replicate crosswalks and traffic, and a final beach level with a timer driven by the rising tide. On the programming side, I used AI strictly as an assistance tool to streamline implementation, while handling all of the design and logic myself.",
    ecolab_p3: "Since it was my very first game project in Unity, I ran into plenty of general challenges while learning the engine, especially around optimization since I had no experience with it yet and the game ended up quite heavy. Team communication and coordination were also difficult. Because the character interaction and inventory systems were never completed, the robot can move around the levels but cannot vacuum or sort the trash, making the full game unplayable. As a result, players can only walk through the levels one after another with no real ending on the final stage, which remains frustrating given how complete the project could have been.",
    ecolab_retro: "Today, I would build the level design in a much cleaner and more structured way, as it ended up quite messy with separate, poorly organized models. I would also make sure to optimize the game from the start of development and keep closer coordination within the team to finish the inventory system and deliver a fully playable game from start to finish.",

    azulejos_title: "AZULEJO DIGITAL FEST",
    azulejos_p1: "Developed in 2026 during the second year of my undergraduate degree in Multimedia, Azulejo Digital Fest was built around the goal of designing and developing a website from scratch. The assigned brief was to create an event website to promote our faculty and showcase student projects. Since the focus of the assignment was on visual design and front-end layout, the texts on the site are placeholders paired with illustrative images used purely for presentation.",
    azulejos_p2: "On this project, I built the entire website from the ground up, starting with a full visual identity in Figma. I wanted to draw inspiration from Porto while keeping a clean and minimalist aesthetic, and traditional azulejos turned out to be the perfect fit. I designed several different tabs and pages in the prototype before building everything purely in HTML and CSS, without using any JavaScript. For the coding stage, I used AI strictly as a support tool to streamline implementation, while the entire concept, visual design, and structure of the site were created by me.",
    azulejos_p3: "My main challenge was getting to grips with Figma. It was my very first time using the software, so I had to learn everything from scratch as I went. Coming up with fresh, original ideas to design a complete website from end to end was also quite tricky, though it turned out to be a rewarding challenge.",
    
    narrative_title: "THE VILLAGE SECRET",
    narrative_p1: "Created in 2025 during my second year of university, The Village Secret is an interactive psychological horror story where every decision shapes the narrative and leads to multiple endings. Players step into the shoes of an amnesic man who, guided by clues linking the mysterious \"Woods Family\" to ten years of accidents on an isolated road, explores an abandoned house before being hunted down by its owner.",
    narrative_p2: "Responsible for the entire programming side in Twine/SugarCube (HTML, CSS, and JavaScript)—leveraging AI as a technical assistant to speed up scripting and system implementation—I built the complete branching tree across 4 chapters. I also implemented survival mechanics (health, sanity, fear, and fatigue), an interactive inventory (flashlight, knife, bandages), time-pressured sequences, and audio integration, while working closely with the team's designer to keep visuals, UI, and storytelling in sync.",
    narrative_p3: "While the coding itself remained straightforward, the biggest challenge was structuring the decision tree without losing clarity. It required continuous organization and close alignment with my teammates to ensure we shared a single unified story and consistent endings across every branch.",
    narrative_retro: "Built in 2025; in hindsight, I would rework the story and its ending. We originally aimed for a much longer game, but our ambition exceeded the timeframe and forced us to cut the narrative midway, leaving the ending feeling abrupt. Today, I would lock in a tighter scope from the start to deliver a complete, well-paced narrative arc."  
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
   4. GALERIA MODULAR MULTI-MÉDIA (IMAGENS + VÍDEOS GOOGLE DRIVE) & LIGHTBOX
   - Funciona com 1 ou vários slides (.project-slide): imagens e/ou vídeos
   - Para adicionar um vídeo do Google Drive num projeto, usa no HTML:
     <div class="project-slide project-slide--video" data-video-drive="COLA_O_LINK_AQUI"></div>
   - O vídeo só carrega quando o slide fica ativo e para automaticamente ao mudar
   - Clicar numa imagem abre em ecrã inteiro; setas ← → navegam entre slides
   ========================================================================== */
function parseGoogleDriveEmbedUrl(rawInput) {
  if (!rawInput) return "";
  const trimmed = rawInput.trim();
  if (!trimmed) return "";

  // Formato padrão: https://drive.google.com/file/d/ID/view?usp=sharing (ou /preview)
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) {
    return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  }

  // Formato alternativo: https://drive.google.com/open?id=ID ou uc?id=ID
  const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch) {
    return `https://drive.google.com/file/d/${idParamMatch[1]}/preview`;
  }

  // Caso seja colado apenas o ID direto do ficheiro do Google Drive
  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) {
    return `https://drive.google.com/file/d/${trimmed}/preview`;
  }

  // Fallback caso já seja um link embed direto
  return trimmed;
}

function createDriveIframe(embedUrl, title) {
  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.title = title || "Vídeo do projeto";
  iframe.allow = "autoplay; fullscreen";
  iframe.allowFullscreen = true;
  iframe.setAttribute("allowfullscreen", "");
  iframe.loading = "eager";
  return iframe;
}

function initProjectGalleryAndLightbox() {
  const mediaStage = document.getElementById("project-media-stage");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  if (!mediaStage || !lightbox || !lightboxImg) return;

  // Cria automaticamente o contentor de vídeo dentro do lightbox se ainda não existir
  let lightboxVideo = document.getElementById("lightbox-video");
  if (!lightboxVideo) {
    lightboxVideo = document.createElement("div");
    lightboxVideo.id = "lightbox-video";
    lightboxVideo.className = "lightbox-video";
    lightboxVideo.hidden = true;
    lightboxImg.insertAdjacentElement("afterend", lightboxVideo);
  }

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

  function getSlideVideoUrl(slide) {
    if (!slide) return "";
    if (slide.dataset.videoDrive) {
      return parseGoogleDriveEmbedUrl(slide.dataset.videoDrive);
    }
    const existingIframe = slide.querySelector("iframe");
    if (existingIframe && existingIframe.dataset.src) {
      return parseGoogleDriveEmbedUrl(existingIframe.dataset.src);
    }
    return "";
  }

  function isVideoSlide(slide) {
    return Boolean(getSlideVideoUrl(slide));
  }

  function unloadSlideVideo(slide) {
    if (!slide || !isVideoSlide(slide)) return;
    const iframe = slide.querySelector("iframe");
    if (iframe) iframe.remove();
  }

  function loadSlideVideo(slide) {
    if (!slide) return;
    const embedUrl = getSlideVideoUrl(slide);
    if (!embedUrl) return;
    slide.classList.add("project-slide--video");
    if (!slide.querySelector("iframe")) {
      const title = slide.dataset.videoTitle || "Vídeo do projeto";
      slide.appendChild(createDriveIframe(embedUrl, title));
    }
  }

  function syncLightboxMedia(slide) {
    const videoUrl = getSlideVideoUrl(slide);
    if (videoUrl) {
      lightboxImg.hidden = true;
      lightboxImg.src = "";
      lightboxVideo.hidden = false;
      lightboxVideo.innerHTML = "";
      lightboxVideo.appendChild(
        createDriveIframe(videoUrl, slide.dataset.videoTitle || "Vídeo do projeto")
      );
    } else {
      const activeImg = slide.querySelector("img");
      lightboxVideo.hidden = true;
      lightboxVideo.innerHTML = "";
      if (activeImg) {
        lightboxImg.hidden = false;
        lightboxImg.src = activeImg.src;
        lightboxImg.alt = activeImg.alt;
      }
    }
  }

  function showSlide(newIndex) {
    currentIndex = (newIndex + slides.length) % slides.length;
    const isLightboxOpen = lightbox.classList.contains("is-open");

    slides.forEach((slide, idx) => {
      const isActive = idx === currentIndex;
      slide.classList.toggle("is-active", isActive);

      if (isVideoSlide(slide)) {
        slide.classList.add("project-slide--video");
        // Só carrega o vídeo no palco quando está visível e o lightbox está fechado
        if (isActive && !isLightboxOpen) {
          loadSlideVideo(slide);
        } else {
          unloadSlideVideo(slide);
        }
      }
    });

    const activeSlide = slides[currentIndex];
    mediaStage.classList.toggle("is-video-active", isVideoSlide(activeSlide));

    const label = `${pad2(currentIndex + 1)} / ${pad2(slides.length)}`;
    if (counterEl) counterEl.textContent = label;
    if (lightboxCounter) lightboxCounter.textContent = label;

    if (isLightboxOpen) {
      syncLightboxMedia(activeSlide);
    }
  }

  // Mostra as setas e o contador automaticamente quando houver 2 ou mais slides (imagens ou vídeos)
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
    const activeSlide = slides[currentIndex];
    // Em slides de vídeo, deixa o clique livre para os controlos do player Google Drive
    if (isVideoSlide(activeSlide)) return;
    const activeImg = activeSlide.querySelector("img");
    if (!activeImg) return;
    syncLightboxMedia(activeSlide);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxVideo.innerHTML = "";
    lightboxVideo.hidden = true;
    lightboxImg.hidden = false;
    const activeSlide = slides[currentIndex];
    if (isVideoSlide(activeSlide)) {
      loadSlideVideo(activeSlide);
    }
  }

  mediaStage.addEventListener("click", openLightbox);
  mediaStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      if (isVideoSlide(slides[currentIndex])) return;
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


// Aplica o idioma guardado imediatamente (antes do primeiro render completo)
// para eliminar o flash do texto em francês ao recarregar a página
applyLanguage(getSavedLang());
document.documentElement.removeAttribute("data-i18n-ready");

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInfiniteCarousel();
  initProjectGalleryAndLightbox();
  initStageActions();
  initLanguageSwitcher();
});


/* ==========================================================================
   6. Abre o PDF do CV consoante o idioma ativo (PT / FR / EN)
   ========================================================================== */
(function () {
  const cvFiles = {
    pt: 'assets/cv-pt.pdf',
    fr: 'assets/cv-fr.pdf',
    en: 'assets/cv-en.pdf'
  };

  function updateCvLink(lang) {
    const cvLink = document.getElementById('cv-link');
    if (!cvLink) return;
    const activeLang = cvFiles[lang] ? lang : 'fr';
    cvLink.setAttribute('href', cvFiles[activeLang]);
  }

  const initialLang = localStorage.getItem('portfolio-lang') || document.documentElement.lang || 'fr';
  updateCvLink(initialLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateCvLink(btn.dataset.lang);
    });
  });
})();