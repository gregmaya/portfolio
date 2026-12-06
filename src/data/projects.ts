// PLACEHOLDER SHORTLIST. Facts come from the CV; tiers, order, tints and
// image ratios are wireframe guesses to be replaced during curation.
// Areas: always m² first, sq ft in brackets.
// `order` sets the sequence on the home page (lower = earlier); it is never shown.

export type Lang = 'en' | 'es';
export type Tier = 'featured' | 'grid' | 'more';
type T = string | { en: string; es: string };

export interface Slide { src: string; alt: T; caption: T }
// An info cell is text, or one or more links (shown as `label ↗`, separated by ·).
export interface InfoLink { label: T; url: string }
type Cell = T | InfoLink[];

export interface Project {
  slug: string;
  order: number;
  tier: Tier;
  title: T;
  category: T;
  year: string;
  info: [T, Cell][];  // each project defines its own rows
  ratio: string;   // placeholder cover aspect ratio
  tint: string;    // pale page tint
  // `embed` makes the cover a live tool that loads on click (the home card keeps `src`); `mratio`/`msrc` for phones.
  cover?: { src: string; alt: T; embed?: string; mratio?: string; msrc?: string };
  // A figure is one image (`src`) or a slideshow (`slides`), placed after the section with the same index.
  // `embed` (a URL) makes it a live tool that loads only on click, with `src` as its poster;
  // `mratio` and `msrc` are its aspect ratio and poster on phones.
  // `shot` marks a software screenshot (gets the screen shadow). `null` leaves a section without a figure.
  figures?: ({ src?: string; slides?: Slide[]; embed?: string; mratio?: string; msrc?: string; shot?: boolean; ratio: string; alt: T; caption: T } | null)[];
  // Two small figures side by side after the text, sized so both come out the same height. `youtube` (a video id) puts a video in the slot,
  // with `src` as its poster; YouTube loads only on play.
  pair?: { src?: string; youtube?: string; ratio: string; alt: T; caption: T }[];
  // Written case study. Without it the page shows placeholder text.
  // Text paraphrases public sources in Greg's voice; never paste third-party text.
  body?: { standfirst: T; sections: { h: T; p: T[] }[]; source?: { label: T; url: string } };
}

export const tr = (v: T, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

const TO_ADD = { en: 'To add', es: 'Por añadir' };

const raw: Project[] = [
  {
    slug: 'city-science-lab', order: 10, tier: 'featured', ratio: '3 / 2', tint: '#eef1ec', year: '2023–2025',
    title: { en: 'The City Science Lab: a room for building and testing tools with the people who run cities', es: 'El City Science Lab: un espacio para construir y probar herramientas con quienes gobiernan las ciudades' },
    category: { en: 'City science', es: 'Ciencia urbana' },
    cover: {
      src: 'images/city-lab/city-lab-2024-03-a.jpg',
      alt: { en: 'Visitors around a touch table and wall screens in the Norman Foster Institute City Lab', es: 'Visitantes en torno a una mesa táctil y pantallas murales en el City Lab del Norman Foster Institute' },
    },
    figures: [
      { src: 'images/city-lab/city-lab-1-table.webp', ratio: '8 / 9',
        alt: { en: 'A group gathered round the touch table in the first City Lab, with a wall screen behind', es: 'Un grupo alrededor de la mesa táctil del primer City Lab, con una pantalla mural detrás' },
        caption: { en: 'Round the touch table in the first lab, Norman Foster Institute, Madrid.', es: 'Alrededor de la mesa táctil del primer laboratorio, Norman Foster Institute, Madrid.' } },
      { ratio: '16 / 9',
        alt: { en: 'City Pulse prototype screens', es: 'Pantallas del prototipo de City Pulse' },
        caption: { en: 'City Pulse, prototype screens.', es: 'City Pulse, pantallas del prototipo.' },
        slides: [
          { src: 'images/city-lab/city-pulse/1-landing.webp',
            alt: { en: 'City Pulse landing page with one card per city: Athens, Bilbao, Madrid', es: 'Página de inicio de City Pulse con una tarjeta por ciudad: Atenas, Bilbao, Madrid' },
            caption: { en: 'One entry per city.', es: 'Una entrada por ciudad.' } },
          { src: 'images/city-lab/city-pulse/2-overview.webp',
            alt: { en: 'Athens overview: hexagon map, six theme scores and a radar chart compared with Bilbao', es: 'Vista general de Atenas: mapa hexagonal, seis indicadores y un gráfico radial comparado con Bilbao' },
            caption: { en: 'City overview: six themes, Athens compared with Bilbao.', es: 'Vista de ciudad: seis temas, Atenas comparada con Bilbao.' } },
          { src: 'images/city-lab/city-pulse/3-theme-comparison.webp',
            alt: { en: 'Six maps of Athens, one per theme, on a hexagon grid', es: 'Seis mapas de Atenas, uno por tema, sobre una malla hexagonal' },
            caption: { en: 'The six themes side by side.', es: 'Los seis temas, uno junto a otro.' } },
          { src: 'images/city-lab/city-pulse/4-dive-in.webp',
            alt: { en: 'Two areas selected on a map and compared on granularity of urban fabric', es: 'Dos zonas seleccionadas en un mapa y comparadas por granularidad del tejido urbano' },
            caption: { en: 'Two places compared on one theme.', es: 'Dos lugares comparados en un tema.' } },
          { src: 'images/city-lab/city-pulse/5-theme-models.webp',
            alt: { en: 'Two theme maps with histograms and a k-means cluster scatter plot', es: 'Dos mapas temáticos con histogramas y un diagrama de dispersión de clusters k-means' },
            caption: { en: 'Neighbourhoods clustered on two themes.', es: 'Barrios agrupados según dos temas.' } },
          { src: 'images/city-lab/city-pulse/6-pedestrian.webp',
            alt: { en: 'Walking catchment around a point in Athens with counts of nearby amenities', es: 'Área a pie alrededor de un punto de Atenas con el recuento de servicios cercanos' },
            caption: { en: 'Pedestrian view: what is within 5 to 20 minutes on foot.', es: 'Vista peatonal: qué queda a 5–20 minutos a pie.' } },
        ] },
      { src: 'images/city-lab/city-lab-2-2026-model.webp', ratio: '3 / 2',
        alt: { en: 'Visitors around the physical model of Madrid in the second lab, with map tools on the wall screens', es: 'Visitantes alrededor de la maqueta física de Madrid en el segundo laboratorio, con herramientas cartográficas en las pantallas' },
        caption: { en: 'The second lab, opened in January 2026. I worked on some of its tools, not on the room.', es: 'El segundo laboratorio, inaugurado en enero de 2026. Trabajé en algunas de sus herramientas, no en el espacio.' } },
    ],
    // Closing pair after the text. A slot with neither src nor youtube shows a placeholder.
    pair: [
      { src: 'images/city-lab/city-lab-2-city-pulse-wall.webp', ratio: '4 / 5',
        alt: { en: 'City Pulse on the main wall screen of the second lab, above the model of Madrid', es: 'City Pulse en la pantalla mural principal del segundo laboratorio, sobre la maqueta de Madrid' },
        caption: { en: 'City Pulse on the wall of the second lab.', es: 'City Pulse en la pantalla del segundo laboratorio.' } },
      { ratio: '9 / 16', youtube: '1o-Isamhx60', src: 'images/city-lab/city-lab-2-video-poster.webp',
        alt: { en: 'Norman Foster Institute video from the second lab', es: 'Vídeo del Norman Foster Institute sobre el segundo laboratorio' },
        caption: { en: 'The second lab, January 2026. Video: Norman Foster Institute.', es: 'El segundo laboratorio, enero de 2026. Vídeo: Norman Foster Institute.' } },
    ],
    info: [
      [{ en: 'Institution', es: 'Institución' }, 'Norman Foster Institute, Madrid'],
      [{ en: 'Role', es: 'Rol' }, { en: 'City Science Coordinator. Built the foundation of the first lab and many of its tools', es: 'Coordinador de City Science. Construí la base del primer laboratorio y muchas de sus herramientas' }],
      [{ en: 'Flagship tool', es: 'Herramienta principal' }, { en: 'City Pulse, a sustainability diagnostic for 7 European cities', es: 'City Pulse, un diagnóstico de sostenibilidad para 7 ciudades europeas' }],
      [{ en: 'Audience', es: 'Público' }, { en: 'Mayors, city administrations and partner organisations', es: 'Alcaldes, administraciones municipales y organizaciones socias' }],
      [{ en: 'Funding', es: 'Financiación' }, { en: '€5M, Bloomberg Philanthropies', es: '5 M€, Bloomberg Philanthropies' }],
      [{ en: 'Years', es: 'Años' }, '2023–2025'],
    ],
    body: {
      standfirst: {
        en: "At the Norman Foster Institute I set up the first City Science Lab: a room for building city tools and testing them with the people who make decisions about cities. It worked as an incubator. Tools were developed there, shown to mayors, administrations and partners, and shaped by what those conversations asked of them.",
        es: 'En el Norman Foster Institute monté el primer City Science Lab: un espacio para construir herramientas urbanas y probarlas con quienes toman decisiones sobre las ciudades. Funcionó como una incubadora. Las herramientas se desarrollaban allí, se mostraban a alcaldes, administraciones y socios, y se ajustaban a lo que esas conversaciones pedían.',
      },
      sections: [
        { h: { en: 'Why a room', es: 'Por qué un espacio' }, p: [
          { en: 'Evidence changes decisions when the people deciding can see it, question it and try options while they are in the room. The lab was designed for that kind of meeting: large wall screens and touch tables running live tools, where a mayor or a board could explore their own city with us.',
            es: 'La evidencia cambia decisiones cuando quienes deciden pueden verla, cuestionarla y probar alternativas en el mismo momento. El laboratorio se diseñó para ese tipo de reunión: grandes pantallas murales y mesas táctiles con herramientas en vivo, donde un alcalde o un consejo podía explorar su propia ciudad con nosotros.' },
        ] },
        { h: { en: 'What I built', es: 'Qué construí' }, p: [
          { en: 'I laid the foundation of the first lab and built many of the tools that ran in it. The main one was City Pulse, a sustainability diagnostic for seven European cities, written for policymakers without a technical background.',
            es: 'Puse las bases del primer laboratorio y construí muchas de las herramientas que funcionaban en él. La principal fue City Pulse, un diagnóstico de sostenibilidad para siete ciudades europeas, pensado para responsables públicos sin perfil técnico.' },
        ] },
        { h: { en: 'What it led to', es: 'A qué condujo' }, p: [
          { en: 'The tools became the core of an educational programme that secured €5M from Bloomberg Philanthropies. In January 2026 the Institute opened a second, larger lab, with a physical model of Madrid, built on the foundation of the first and running many of the same tools.',
            es: 'Las herramientas se convirtieron en el núcleo de un programa formativo que obtuvo 5 M€ de Bloomberg Philanthropies. En enero de 2026 el Instituto abrió un segundo laboratorio, más grande y con una maqueta física de Madrid, construido sobre la base del primero y con muchas de las mismas herramientas.' },
        ] },
      ],
    },
  },
  {
    slug: 'athens-2030', order: 20, tier: 'featured', ratio: '1 / 1', tint: '#f2efe9', year: '2024',
    title: { en: 'Athens 2030 Climate Neutrality Action Plan', es: 'Plan de Acción de Neutralidad Climática 2030 de Atenas' },
    category: { en: 'Climate policy', es: 'Política climática' },
    info: [
      [{ en: 'Client', es: 'Cliente' }, { en: 'City of Athens', es: 'Ayuntamiento de Atenas' }],
      [{ en: 'With', es: 'Con' }, 'Norman Foster Institute'],
      [{ en: 'Role', es: 'Rol' }, { en: 'Named contributor', es: 'Colaborador acreditado' }],
      [{ en: 'Published', es: 'Publicado' }, { en: 'September 2024', es: 'Septiembre de 2024' }],
      [{ en: 'Framework', es: 'Marco' }, { en: 'EU Mission for 100 Climate-Neutral and Smart Cities', es: 'Misión de la UE de 100 Ciudades Climáticamente Neutras e Inteligentes' }],
      [{ en: 'Evidence base', es: 'Base técnica' }, { en: 'Athens 2024 City Report', es: 'Athens 2024 City Report' }],
    ],
    body: {
      standfirst: {
        en: "Athens has committed to reaching net-zero emissions by 2030 as one of the EU's 100 climate-neutral cities. I'm a named contributor to the Action Plan the city published in September 2024, through the heat diagnosis the Norman Foster Institute's 2024 cohort produced for it.",
        es: 'Atenas se ha comprometido a alcanzar cero emisiones netas en 2030 como una de las 100 ciudades climáticamente neutras de la UE. Figuro como colaborador del Plan de Acción que el Ayuntamiento publicó en septiembre de 2024, a través del diagnóstico de calor que la promoción 2024 del Norman Foster Institute elaboró para él.',
      },
      sections: [
        { h: { en: 'The plan', es: 'El plan' }, p: [
          { en: "The plan sets out the city's route to net zero. It builds on policies already in place, coordinates measures across sectors and comes with an investment plan.",
            es: 'El plan traza el camino de la ciudad hacia las cero emisiones netas. Parte de las políticas existentes, coordina medidas entre sectores e incluye un plan de inversiones.' },
        ] },
        { h: { en: 'Our contribution', es: 'Nuestra aportación' }, p: [
          { en: "The cohort's analysis of where heat makes Athens most vulnerable, and its proposals for specific places, informed several of the plan's recommendations. It gave them a firmer evidence base and a clearer sense of where in the city to act.",
            es: 'El análisis de la promoción sobre dónde el calor hace más vulnerable a Atenas, y sus propuestas para lugares concretos, informaron varias recomendaciones del plan. Les dio una base empírica más sólida y una idea más clara de dónde actuar en la ciudad.' },
        ] },
      ],
      source: { label: { en: 'Norman Foster Institute reports', es: 'Informes del Norman Foster Institute' }, url: 'https://normanfosterinstitute.org/publications/category/reports/' },
    },
  },
  {
    slug: 'athens-2024-report', order: 30, tier: 'featured', ratio: '1 / 1', tint: '#f4eeea', year: '2025',
    title: { en: 'Athens 2024: a heat diagnosis for the city', es: 'Atenas 2024: un diagnóstico del calor para la ciudad' },
    category: { en: 'Spatial planning', es: 'Planificación espacial' },
    info: [
      [{ en: 'Type', es: 'Tipo' }, { en: 'City Report', es: 'Informe de ciudad' }],
      [{ en: 'Publisher', es: 'Editor' }, 'Norman Foster Institute'],
      [{ en: 'Role', es: 'Rol' }, { en: 'Project supervisor', es: 'Supervisor del proyecto' }],
      [{ en: 'Team', es: 'Equipo' }, { en: '9-person master\'s cohort; supervised with Gareth Simons, Irene Martín Luque, Claudia Zambrano and Paloma Díaz', es: 'Promoción de máster de 9 personas; supervisión con Gareth Simons, Irene Martín Luque, Claudia Zambrano y Paloma Díaz' }],
      [{ en: 'Published', es: 'Publicado' }, { en: 'January 2025', es: 'Enero de 2025' }],
      [{ en: 'Fed into', es: 'Alimentó' }, { en: 'Athens 2030 Climate Neutrality Action Plan', es: 'Plan de Acción de Neutralidad Climática 2030 de Atenas' }],
    ],
    body: {
      standfirst: {
        en: "A diagnosis of heat risk in Athens, produced with the Norman Foster Institute's 2024 cohort to show the city where small changes to its streets and public spaces would do the most good.",
        es: 'Un diagnóstico del riesgo de calor en Atenas, elaborado con la promoción 2024 del Norman Foster Institute para mostrar a la ciudad dónde pequeños cambios en sus calles y espacios públicos tendrían más efecto.',
      },
      sections: [
        { h: { en: 'The question', es: 'La pregunta' }, p: [
          { en: 'Heat is the most pressing climate risk Athens faces, alongside flash floods and a growing threat to its water supply. Sealed surfaces, scarce green space and streets built around the car make it worse. So do poorly insulated homes and energy poverty, which leave older people, children, minorities and low-income households most exposed.',
            es: 'El calor es el riesgo climático más urgente para Atenas, junto con las inundaciones repentinas y una amenaza creciente sobre el agua. Lo agravan las superficies selladas, la escasez de zonas verdes y unas calles pensadas para el coche. También las viviendas mal aisladas y la pobreza energética, que dejan más expuestos a mayores, niños, minorías y hogares con pocos recursos.' },
          { en: 'The city needed to know where to act first.', es: 'La ciudad necesitaba saber por dónde empezar.' },
        ] },
        { h: { en: 'Data and method', es: 'Datos y método' }, p: [
          { en: 'We combined geospatial analysis, fieldwork and a review of the research to define metrics and benchmarks for urban comfort. Measured street by street, they ranked the places where intervention would do the most good. Each priority site was then paired with elements from a toolbox written for Athens, favouring small, practical changes to streets and public spaces whose benefits add up over time.',
            es: 'Combinamos análisis geoespacial, trabajo de campo y revisión de la literatura para definir métricas y umbrales de confort urbano. Medidas calle a calle, permitieron ordenar los lugares donde intervenir tendría más efecto. A cada sitio prioritario se le asignaron elementos de una caja de herramientas pensada para Atenas, con preferencia por cambios pequeños y prácticos en calles y espacios públicos cuyos beneficios se acumulan con el tiempo.' },
        ] },
        { h: { en: 'What changed', es: 'Qué cambió' }, p: [
          { en: "The heat vulnerability analysis and the place-based proposals informed several recommendations in the city's 2030 Climate Neutrality Action Plan.",
            es: 'El análisis de vulnerabilidad al calor y las propuestas localizadas informaron varias recomendaciones del Plan de Acción de Neutralidad Climática 2030 de la ciudad.' },
        ] },
      ],
      source: { label: { en: 'Norman Foster Institute reports', es: 'Informes del Norman Foster Institute' }, url: 'https://normanfosterinstitute.org/publications/category/reports/' },
    },
  },
  {
    slug: 'city-reports', order: 40, tier: 'grid', ratio: '3 / 4', tint: '#eef0f2', year: '2026',
    title: { en: 'City Reports: Melilla, Freetown, Cape Town', es: 'Informes de ciudad: Melilla, Freetown, Ciudad del Cabo' },
    category: { en: 'Spatial planning', es: 'Planificación espacial' },
    info: [
      [{ en: 'Client', es: 'Cliente' }, 'Norman Foster Institute'],
      [{ en: 'Cities', es: 'Ciudades' }, { en: 'Melilla, Freetown, Cape Town', es: 'Melilla, Freetown, Ciudad del Cabo' }],
      [{ en: 'Role', es: 'Rol' }, { en: 'Project supervisor', es: 'Supervisor del proyecto' }],
      [{ en: 'Published', es: 'Publicado' }, { en: 'January 2026', es: 'Enero de 2026' }],
    ],
  },
  {
    slug: 'bogota-atlas', order: 50, tier: 'grid', ratio: '4 / 3', tint: '#edf0ee', year: '2026',
    title: { en: 'Bogotá Atlas: an open population model and viewer', es: 'Atlas de Bogotá: modelo y visor abiertos de población' },
    category: { en: 'Spatial data', es: 'Datos espaciales' },
    info: [
      [{ en: 'Type', es: 'Tipo' }, { en: 'Open data model and web viewer', es: 'Modelo de datos abiertos y visor web' }],
      [{ en: 'Stack', es: 'Tecnología' }, 'Python · React · MapLibre · PMTiles'],
      [{ en: 'Licence', es: 'Licencia' }, 'MIT (code) · CC BY 4.0 (data)'],
      [{ en: 'Status', es: 'Estado' }, { en: 'In development', es: 'En desarrollo' }],
      [{ en: 'Repo', es: 'Repositorio' }, TO_ADD],
    ],
  },
  {
    slug: 'j-graph', order: 55, tier: 'grid', ratio: '4 / 3', tint: '#f1efea', year: '2019–',
    title: { en: 'J-Graph: justified graphs for buildings, places and networks', es: 'J-Graph: grafos justificados para edificios, lugares y redes' },
    category: { en: 'Space Syntax', es: 'Space Syntax' },
    // The cover is the live mini embed (still on the home card, click-to-load on the project page).
    cover: {
      src: 'images/j-graph/embed-poster-desktop.webp',
      embed: 'https://gregmaya.github.io/J-Graph/#/embed/mini', mratio: '1 / 1', msrc: 'images/j-graph/embed-poster-phone.webp',
      alt: { en: 'J-Graph: the justified graph of Casa Río Frío, coloured by integration, with the plan beside it. Pick any space to stand in and the graph rearranges around it.', es: 'J-Graph: el grafo justificado de la Casa Río Frío, coloreado por integración, con el plano al lado. Elige cualquier espacio como punto de partida y el grafo se reordena a su alrededor.' },
    },
    // The tool first, then its range, then the checks; the 2019 workshops close as the origin story.
    // Fig. 1 = scenario comparison; Fig. 2 = Europe sample; Fig. 3 = space types animation (after the checks); Fig. 4 = workshop photo; pair = the two posters.
    // Spare: images/j-graph/workshop-2019-b.webp (second workshop photo, darker).
    figures: [
      { src: 'images/j-graph/scenario-comparison.webp', ratio: '1382 / 492', shot: true,
        alt: { en: 'Two J-graphs of a flat side by side, Base and Option 2, with a summary table comparing their measures', es: 'Dos grafos justificados de una vivienda lado a lado, Base y Opción 2, con una tabla que compara sus medidas' },
        caption: { en: 'Two versions of a flat compared. Option 2 adds a space between the entrance and the living room and links some of the rooms to each other: dead ends (type A) fall from 75% to 33% of the spaces, rings appear (types C and D), and mean integration drops from 1.454 to 1.043.', es: 'Dos versiones de una vivienda comparadas. La Opción 2 añade un espacio entre la entrada y el salón y conecta algunas estancias entre sí: los fondos de saco (tipo A) bajan del 75 % al 33 % de los espacios, aparecen anillos (tipos C y D) y la integración media baja de 1,454 a 1,043.' } },
      { src: 'images/j-graph/europe-land-borders.webp', ratio: '1410 / 580', shot: true,
        alt: { en: 'J-Graph with the countries of Europe on a map, linked by land borders, and their justified graph from Germany coloured by integration', es: 'J-Graph con los países de Europa sobre un mapa, unidos por fronteras terrestres, y su grafo justificado desde Alemania coloreado por integración' },
        caption: { en: "Europe's countries by land border, hung from Germany. Every country you can reach overland is within five borders; the islands fall outside the graph, with sea crossings drawn as dotted visual links. Map data: Natural Earth.", es: 'Los países de Europa por frontera terrestre, colgados desde Alemania. Todo país al que se llega por tierra está a cinco fronteras o menos; las islas quedan fuera del grafo y los cruces por mar se dibujan como enlaces visuales punteados. Datos: Natural Earth.' } },
      { src: 'images/j-graph/space-types.webp', ratio: '800 / 340',
        alt: { en: 'Animation building the four space types one after another: A, a dead end; B, a space leading to dead ends; C, a space on a ring; D, a space where rings meet', es: 'Animación que construye los cuatro tipos de espacio uno tras otro: A, un fondo de saco; B, un espacio que lleva a fondos de saco; C, un espacio en un anillo; D, un espacio donde se juntan anillos' },
        caption: { en: 'The four space types (Hillier, 1996). A: a dead end. B: a space that leads only to dead ends. C: a space on a single ring. D: a space where rings meet.', es: 'Los cuatro tipos de espacio (Hillier, 1996). A: un fondo de saco. B: un espacio que solo lleva a fondos de saco. C: un espacio en un único anillo. D: un espacio donde se juntan anillos.' } },
      { src: 'images/j-graph/workshop-2019-a.webp', ratio: '4 / 3',
        alt: { en: 'Greg presenting a slide titled "How do you measure space?" to workshop participants', es: 'Greg presentando una diapositiva titulada «¿Cómo medir el espacio?» a los participantes del taller' },
        caption: { en: 'One of the 2019 workshops: how do you measure space?', es: 'Uno de los talleres de 2019: ¿cómo medir el espacio?' } },
    ],
    pair: [
      { src: 'images/j-graph/poster-2019-caldas.webp', ratio: '16 / 9',
        alt: { en: 'Poster: Spatial analysis workshop, Salmona Fellowship 2019, Centro Cultural Universitario Rogelio Salmona, 7 September 2019', es: 'Cartel: Taller de análisis espacial, Salmona Fellowship 2019, Centro Cultural Universitario Rogelio Salmona, 7 de septiembre de 2019' },
        caption: { en: 'Centro Cultural Universitario Rogelio Salmona, 7 September 2019.', es: 'Centro Cultural Universitario Rogelio Salmona, 7 de septiembre de 2019.' } },
      { src: 'images/j-graph/poster-2019-mambo.webp', ratio: '1 / 1',
        alt: { en: 'Poster: workshop on the principles of architectural configuration and the work of Rogelio Salmona, MAMBO, 1 October', es: 'Cartel: taller Principios de la configuración arquitectónica y la obra de Rogelio Salmona, MAMBO, 1 de octubre' },
        caption: { en: 'MAMBO, Bogotá, 1 October 2019.', es: 'MAMBO, Bogotá, 1 de octubre de 2019.' } },
    ],
    info: [
      [{ en: 'Links', es: 'Enlaces' }, [
        { label: { en: 'Open the tool', es: 'Abrir la herramienta' }, url: 'https://gregmaya.github.io/J-Graph/' },
        { label: { en: 'Notebook (Colab)', es: 'Cuaderno (Colab)' }, url: 'https://colab.research.google.com/github/gregmaya/J-Graph/blob/main/notebooks/jgraph_walkthrough.ipynb' },
        { label: { en: 'Code', es: 'Código' }, url: 'https://github.com/gregmaya/J-Graph' },
      ]],
      [{ en: 'Type', es: 'Tipo' }, { en: 'Free, open-source web tool and Python library', es: 'Herramienta web libre y de código abierto, con librería de Python' }],
      [{ en: 'Samples', es: 'Ejemplos' }, { en: '66 in five categories: buildings, flats, territories, metro networks, social networks', es: '66 en cinco categorías: edificios, viviendas, territorios, redes de metro, redes sociales' }],
      [{ en: 'Measures', es: 'Medidas' }, { en: 'Depth, mean depth, RA, RRA, integration, space types A–D', es: 'Profundidad, profundidad media, RA, RRA, integración, tipos de espacio A–D' }],
      [{ en: 'Stack', es: 'Tecnología' }, 'Svelte · TypeScript · SVG · Python · NetworkX'],
      [{ en: 'Licence', es: 'Licencia' }, 'MIT'],
      [{ en: 'Began', es: 'Inicio' }, { en: 'Salmona Fellowship workshops, British Council, 2019', es: 'Talleres de la Salmona Fellowship, British Council, 2019' }],
      [{ en: 'Status', es: 'Estado' }, { en: 'Ongoing', es: 'En curso' }],
    ],
    body: {
      standfirst: {
        en: 'J-Graph is a free browser tool for drawing a graph over a plan or a map and reading Space Syntax measures from it. It works on anything that can be drawn as places and the links between them: a house, a metro network, the countries of a continent, a web of family marriages. I built it for students learning Space Syntax, including mine at OsloMet, and for architects checking their own plans.',
        es: 'J-Graph es una herramienta gratuita en el navegador para dibujar un grafo sobre un plano o un mapa y leer en él las medidas de Space Syntax. Sirve para todo lo que se pueda dibujar como lugares y conexiones entre ellos: una casa, una red de metro, los países de un continente, una red de matrimonios entre familias. La hice para estudiantes de Space Syntax, incluidos los míos en OsloMet, y para arquitectos que quieren revisar sus propios planos.',
      },
      sections: [
        { h: { en: 'What it does', es: 'Qué hace' }, p: [
          { en: 'You load a plan, place a node in each space and link the ones you can walk between. The justified graph hangs from whichever spaces you pick as origins and redraws as you work, with depth, mean depth, integration and A–D space types for every space. Floors, alternative scenarios and lines of sight are built in. It runs in the browser and plans are never uploaded, which matters to architects working on unpublished schemes.',
            es: 'Se carga un plano, se pone un nodo en cada espacio y se unen los que se comunican. El grafo justificado cuelga de los espacios que se elijan como origen y se redibuja sobre la marcha, con profundidad, profundidad media, integración y tipo de espacio A–D para cada uno. Incluye plantas, escenarios alternativos y relaciones visuales. Funciona en el navegador y los planos nunca se suben a ningún sitio, algo que importa a los arquitectos con proyectos sin publicar.' },
        ] },
        { h: { en: 'Beyond buildings', es: 'Más allá de los edificios' }, p: [
          { en: 'A justified graph only needs things and the links between them, so the sample library goes well past architecture. Next to Casa Río Frío and fifty ordinary flats from the ResPlan dataset there are territories, with regions as spaces and shared borders as links, from Madrid\'s neighbourhoods to the countries of Europe. There are five metro networks, read with stations as spaces, where depth counts stops, or with lines as spaces, where depth counts changes. And there are networks with no plan behind them at all: marriages between Florentine families in the 1430s, friendships in Zachary\'s karate club, the characters who meet in Les Misérables.',
            es: 'Un grafo justificado solo necesita cosas y conexiones entre ellas, así que la biblioteca de ejemplos va mucho más allá de la arquitectura. Junto a la Casa Río Frío y cincuenta viviendas corrientes del conjunto ResPlan hay territorios, con regiones como espacios y fronteras compartidas como conexiones, desde los barrios de Madrid hasta los países de Europa. Hay cinco redes de metro, leídas con estaciones como espacios, donde la profundidad cuenta paradas, o con líneas como espacios, donde cuenta transbordos. Y hay redes sin ningún plano detrás: los matrimonios entre familias florentinas en la década de 1430, las amistades del club de kárate de Zachary, los personajes que se encuentran en Los miserables.' },
          { en: 'The questions carry over. How deep a bedroom sits in a house, how many borders separate two countries and how central a family is among its in-laws are read with the same measures.',
            es: 'Las preguntas se trasladan. Qué tan profundo queda un dormitorio en una casa, cuántas fronteras separan dos países y qué tan central es una familia entre sus parientes políticos se leen con las mismas medidas.' },
        ] },
        { h: { en: 'Numbers you can check', es: 'Números que se pueden comprobar' }, p: [
          { en: 'Each measure has its formula on a Methods page and is computed twice: in the tool, and in a small Python library on NetworkX that reads the same project files. Both are tested against shared graphs whose expected values come from plain NetworkX. Control and choice, a Spanish interface and sharing by link come next.',
            es: 'Cada medida tiene su fórmula en una página de métodos y se calcula dos veces: en la herramienta y en una pequeña librería de Python sobre NetworkX que lee los mismos archivos. Ambas se prueban contra grafos comunes cuyos valores esperados salen de NetworkX sin más. Lo siguiente es control y elección, una interfaz en español y compartir por enlace.' },
        ] },
        { h: { en: 'Where it started', es: 'Dónde empezó' }, p: [
          { en: "The method is older than the tool. I first taught it in 2019 as the British Council's Salmona Fellow, in a workshop on the principles of architectural configuration in Rogelio Salmona's work, held in September at the Centro Cultural Universitario Rogelio Salmona and in October at MAMBO, Bogotá's museum of modern art. Python notebooks followed in 2022 and 2024, and the tool grew out of them.",
            es: 'El método es anterior a la herramienta. Lo enseñé por primera vez en 2019 como Salmona Fellow del British Council, en un taller sobre los principios de la configuración arquitectónica en la obra de Rogelio Salmona, que se hizo en septiembre en el Centro Cultural Universitario Rogelio Salmona y en octubre en el MAMBO, el Museo de Arte Moderno de Bogotá. Después vinieron los cuadernos de Python, en 2022 y 2024, y de ellos salió la herramienta.' },
        ] },
      ],
      source: { label: { en: 'Open J-Graph', es: 'Abrir J-Graph' }, url: 'https://gregmaya.github.io/J-Graph/' },
    },
  },
  {
    slug: 'global-expression-map', order: 60, tier: 'grid', ratio: '16 / 10', tint: '#f0eff3', year: '',
    title: { en: 'Global Expression Report world map', es: 'Mapa mundial del Global Expression Report' },
    category: { en: 'Data visualisation', es: 'Visualización de datos' },
    info: [
      [{ en: 'Client', es: 'Cliente' }, 'Article 19'],
      [{ en: 'Output', es: 'Resultado' }, { en: 'Interactive map embedded in the report site', es: 'Mapa interactivo integrado en la web del informe' }],
      [{ en: 'Hosting', es: 'Alojamiento' }, 'Hugging Face Space'],
      [{ en: 'Year', es: 'Año' }, TO_ADD],
    ],
  },
  {
    slug: 'acasa-pipeline', order: 70, tier: 'grid', ratio: '3 / 4', tint: '#eff0ec', year: '2021–',
    title: { en: 'From weekly to under an hour: rebuilding a delivery pipeline', es: 'De semanal a menos de una hora: rediseño de un flujo de entrega' },
    category: { en: 'Data engineering', es: 'Ingeniería de datos' },
    info: [
      [{ en: 'Client', es: 'Cliente' }, 'ACASA'],
      [{ en: 'Role', es: 'Rol' }, { en: 'Geospatial data architect', es: 'Arquitecto de datos geoespaciales' }],
      [{ en: 'Result', es: 'Resultado' }, { en: 'Delivery cut from weekly to under one hour', es: 'Entrega reducida de semanal a menos de una hora' }],
      [{ en: 'Stack', es: 'Tecnología' }, TO_ADD],
    ],
  },
  {
    slug: 'sense-occupancy', order: 80, tier: 'more', ratio: '1 / 1', tint: '#eeeff1', year: '2018–2021',
    title: { en: 'Occupancy analytics across 46,000 m² of offices', es: 'Analítica de ocupación en 46.000 m² de oficinas' },
    category: { en: 'Spatial analytics', es: 'Analítica espacial' },
    info: [
      [{ en: 'Company', es: 'Empresa' }, 'SENSE, London'],
      [{ en: 'Role', es: 'Rol' }, { en: 'Spatial Intelligence Lead, team of 3', es: 'Responsable de Inteligencia Espacial, equipo de 3' }],
      [{ en: 'Scope', es: 'Alcance' }, { en: '46,000+ m² (500,000+ sq ft) of workspace', es: 'Más de 46.000 m² (500.000 sq ft) de oficinas' }],
      [{ en: 'Result', es: 'Resultado' }, { en: '85% of clients retained through COVID-19', es: '85 % de clientes retenidos durante la COVID-19' }],
    ],
  },
  {
    slug: 'zpae-checker', order: 90, tier: 'more', ratio: '1 / 1', tint: '#f1efec', year: '2026',
    title: { en: 'ZPAE licence checker for Madrid', es: 'Verificador de licencias ZPAE para Madrid' },
    category: { en: 'Tool', es: 'Herramienta' },
    info: [
      [{ en: 'Purpose', es: 'Objetivo' }, { en: 'Check hospitality licence eligibility in acoustic protection zones', es: 'Comprobar la viabilidad de licencias de hostelería en zonas de protección acústica' }],
      [{ en: 'City', es: 'Ciudad' }, 'Madrid'],
      [{ en: 'Repo', es: 'Repositorio' }, TO_ADD],
    ],
  },
  {
    slug: 'oslomet-teaching', order: 100, tier: 'more', ratio: '1 / 1', tint: '#eef1f0', year: '2025–',
    title: { en: 'Teaching Space Syntax and geospatial Python', es: 'Docencia en Space Syntax y Python geoespacial' },
    category: { en: 'Teaching', es: 'Docencia' },
    info: [
      [{ en: 'Institution', es: 'Institución' }, 'OsloMet'],
      [{ en: 'Programme', es: 'Programa' }, 'MSc Transport'],
      [{ en: 'Topics', es: 'Temas' }, { en: 'Space Syntax, smart cities, geospatial Python', es: 'Space Syntax, ciudades inteligentes, Python geoespacial' }],
      [{ en: 'Students', es: 'Estudiantes' }, { en: '25+ mentored', es: 'Más de 25 tutorizados' }],
    ],
  },
  {
    slug: 'configuracion-espacial', order: 110, tier: 'more', ratio: '1 / 1', tint: '#f2f0ec', year: '2018',
    title: 'La configuración espacial: el valor agregado de la arquitectura',
    category: { en: 'Publication', es: 'Publicación' },
    info: [
      [{ en: 'Journal', es: 'Revista' }, 'Proyecto Ideas 20'],
      [{ en: 'Publisher', es: 'Editorial' }, 'Universidad de los Andes'],
      [{ en: 'Language', es: 'Idioma' }, { en: 'Spanish', es: 'Español' }],
      [{ en: 'Year', es: 'Año' }, '2018'],
    ],
  },
  {
    slug: 'salmona', order: 120, tier: 'more', ratio: '1 / 1', tint: '#f1eeea', year: '2015',
    title: 'La arquitectura mnemosénica de Salmona',
    category: { en: 'Publication', es: 'Publicación' },
    info: [
      [{ en: 'Journal', es: 'Revista' }, 'Dearq 16: Acciones Urbanas'],
      [{ en: 'Publisher', es: 'Editorial' }, 'Universidad de los Andes'],
      [{ en: 'Language', es: 'Idioma' }, { en: 'Spanish', es: 'Español' }],
      [{ en: 'Year', es: 'Año' }, '2015'],
    ],
  },
];

export const projects = [...raw].sort((a, b) => a.order - b.order);
export const isToAdd = (v: T) => v === TO_ADD;

// ---------------------------------------------------------------------------
// LONGLIST: every project worth remembering, published or not.
// To publish one, give it the full Project fields above and move it into `raw`.
// `source` says where we found it; `material` is what exists or must be found.
// ---------------------------------------------------------------------------

export type Candidate = 'top' | 'grid' | 'more';
export interface LongEntry {
  title: string;
  period: string;
  org: string;
  candidate: Candidate;   // where it would probably sit if published
  source: string;
  material: string;
}

export const longlist: LongEntry[] = [
  // Norman Foster Institute
  { title: 'NFI City Lab v2 (now part of the live City Science Lab page)', period: '2025–2026', org: 'Norman Foster Institute', candidate: 'top', source: 'CV profile + NFI Instagram', material: 'Official photos on NFI Instagram (posts DSk1gO0DTSw, DL7mn6vNd5I); get originals from NFI' },
  { title: 'Street prioritisation app (prototype, ran in the City Lab)', period: 'to check', org: 'Norman Foster Institute', candidate: 'top', source: 'Greg, 4 Dec 2026', material: 'Live prototype: https://nfi-street-prioritisation.streamlit.app/ . Its own project page, separate from the City Science Lab' },
  { title: 'Heat Resilient Streets (conference paper, Barcelona 2025)', period: '2025', org: 'Norman Foster Institute', candidate: 'more', source: 'CV profile + NFI reports page', material: 'Never consolidated as an official publication: do not publish (decided 3 Dec 2026)' },
  { title: 'NFI City Reports: Bilbao, San Marino (Athens is live)', period: 'January 2025', org: 'Norman Foster Institute', candidate: 'grid', source: 'CV profile + NFI reports page', material: 'Published; abstracts on NFI site. Athens: heat and comfort metrics. Bilbao: the Bilbao Social Booster, a framework for social interaction through public space. San Marino: a 15-minute-city strategy across its regions. Pick figures' },
  { title: 'NFI master programme and urban GIS course (with Gareth Simons)', period: '2023–2025', org: 'Norman Foster Institute', candidate: 'more', source: 'CV profile', material: 'Course material; student work needs permission' },
  // Space Syntax Ltd
  { title: 'Bogotá connectivity model', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Still used in municipal planning; find maps' },
  { title: 'Astana (Nur-Sultan) connectivity-led masterplan, competition win', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Competition boards?' },
  { title: 'Blackfriars foreshore: pedestrian agent-based model (client Thames Tideway, with TfL)', period: '2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile + old portfolio PDF (2 pages)', material: 'Drive folder is empty. Figures exist only inside Portfolio_GMP.pdf (low resolution); need originals' },
  { title: 'UK national multimodal connectivity model', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Network maps' },
  { title: 'Jilin monorail: line alignment, land value per route, and four station squares (one commission, two stages)', period: '2016–2017', org: 'Space Syntax', candidate: 'top', source: 'CV profile + old portfolio PDF + Drive WEBSITE Greg', material: 'Show the design and the analysis. Have: Dadongmen square plan (day, night), station renders, workshop photos (staged in ../portfolio-material/jilin). Want: the land value map comparing two line routes, probably in 2445_Jilin_Metro_Line_Alignment_Assessment_Report_20170305.pptx (Drive, over 10 MB, open by hand). Squares: 2466_Jilin_Metro_Public_Squares_Report_13072017.pptx' },
  { title: 'Paddington wayfinding competition ("Vibrant Paths", Stage 2)', period: 'June 2019', org: 'Competition team (to confirm)', candidate: 'more', source: 'Drive WEBSITE Greg', material: 'Stage 2 PDF credits Maria Rugeles, Dino Zhao, Yaatzil Ceballos, not Greg. Publish only if Greg\'s role is clear' },
  { title: 'Bogotá early diagnosis', period: '2016–2017', org: 'Self-initiated', candidate: 'more', source: 'Old portfolio PDF + old site', material: 'Do not publish (decided 6 Dec 2026)' },
  // Competitions with others
  { title: 'Voto Nacional / Bronx masterplan, ideas competition: Greg led the data and spatial analysis for MOBO Architects', period: '2016', org: 'With MOBO Architects (always credit them)', candidate: 'grid', source: 'Drive WEBSITE Greg + old portfolio PDF', material: 'Lead with the analysis, not the renders: accessibility maps (pedestrian, vehicular, existing), visual integration (VGA), topological steps from the Bronx, isovists. Also 3 final boards and 14 renders for context. Result of the competition and team list to confirm' },
  // SENSE (client decks from this period carry the Spacelab brand)
  { title: 'Sense of place at Tate Modern (MSc dissertation; no relation to the company SENSE)', period: '2016', org: 'MSc Space Syntax (institution to confirm)', candidate: 'grid', source: 'Drive WEBSITE Greg', material: 'Rich: dissertation PDF, 70-slide deck, ~60 figures (VGA, intelligibility buffer, intervisibility J-graphs, observation density maps). Lead with the experimental data methods. Link both ways with the J-Graph page: the intervisibility J-graphs here are the origin of the tool\'s visual connectivity' },
  { title: 'Southbank Centre back-of-house workplace', period: '2019', org: 'SENSE', candidate: 'grid', source: 'Old site (commented out) + Drive WEBSITE Greg', material: 'Full client deck, Greg\'s own 6-block web draft (CONFIGURACION INTERNA), Gephi team networks, block plan. Tie to the BRU and SENSE measurement work. Client permission to check' },
  { title: 'ASOS Studios: relocation options and studio connectivity', period: 'Jan 2019', org: 'SENSE', candidate: 'grid', source: 'Old site (commented out) + Drive WEBSITE Greg', material: 'Board deck (5 options, area schedules), studio network PDFs (current vs ideal), Appendix 1 "detailed connectivity" diagram showing J-graph and depth thinking (staged in ../portfolio-material/asos). VR research photos: Greg has them, not in Drive. Client permission to check' },
  { title: 'Legal & General Real Assets workspace review', period: 'Apr–Jun 2019', org: 'SENSE', candidate: 'more', source: 'Old site (commented out) + Drive WEBSITE Greg', material: 'Two complete decks, 8 site photos. Lower priority: Southbank and ASOS show the same method better. Decks name client staff: never publish those' },
  { title: 'Building Research Unit (BRU): measurement-driven workplace research', period: 'To confirm', org: 'SENSE', candidate: 'grid', source: 'Old site (stub page + index sheet "BRU pipeline @ sense_")', material: 'Stub text only. Images from the Wenlock Road desk-preference study (Dec 2019) can support it; that study is not published on its own (decided 6 Dec 2026)' },
  // Freelance
  { title: 'Healthy Transport: street segments scored by health outcomes', period: 'ongoing', org: 'Independent R&D', candidate: 'top', source: 'CV profile', material: 'Live prototype screenshots' },
  { title: 'Tertiary road quality index, ~700 Colombian municipalities', period: '2021–', org: 'Harvard Business School (BGIE)', candidate: 'grid', source: 'CV profile', material: 'Satellite and index maps' },
  { title: 'People counting at the National Center for the Arts, ~1M visitors/year', period: '2021–', org: 'CNA Bogotá', candidate: 'grid', source: 'CV profile', material: 'Dashboards, photos' },
  { title: 'End Child Poverty spatial analysis', period: '2021–', org: 'End Child Poverty', candidate: 'grid', source: 'Old site (stub page)', material: 'Stub text only' },
  { title: 'PMST: citywide population interpolation for commuting plans', period: '2025–', org: 'EDIM / consultancies', candidate: 'more', source: 'CV profile', material: 'Maps' },
  { title: 'Tableau pipelines for 120+ post-sales managers', period: '2021–', org: 'Accenture (end client JLR)', candidate: 'more', source: 'CV profile', material: 'Likely confidential' },
  // Personal, open source, writing, talks
  { title: 'OpenMapping (Space Syntax open source)', period: 'To confirm', org: 'Open source', candidate: 'more', source: 'CV profile', material: 'GitHub repo' },
  { title: 'Roundabout simplification for street networks (Google Summer of Code 2022, momepy, mentored by Martin Fleischmann)', period: 'Jul–Sep 2022', org: 'Open source (PySAL / momepy)', candidate: 'grid', source: 'Greg, 6 Dec 2026 + GitHub', material: 'momepy PR #371 (roundabout_simplification, merged 9 Sep 2022) and #392 (example notebook, merged 14 Sep 2022); drafts #396, #465; repo gregmaya/gsoc2022_network_simpl (README, flowcharts). Deprecated in momepy (PR #696, 2025) as the street simplification work moved to neatnet. Notebook figures and flowcharts staged in ../portfolio-material/roundabouts' },
  { title: 'momepy contributions', period: 'To confirm', org: 'Open source', candidate: 'more', source: 'CV profile', material: 'GitHub' },
  { title: 'Exploring Salmona (isovists.org, Salmona Fellowship)', period: '2019–2020', org: 'British Council', candidate: 'more', source: 'Old site (articles)', material: 'Published article online' },
  { title: 'Talk: "Introducción a Space Syntax y la Topología Espacial", FADU, Universidad Nacional del Litoral', period: 'June 2023', org: 'FADU-UNL', candidate: 'more', source: 'Old site (talks) + Website index sheet', material: 'Include (decided 6 Dec 2026). Video: https://www.youtube.com/watch?v=1yZJfC19vVY (FADU-UNL postgraduate channel). Long: link to key moments if possible' },
  { title: 'Talks and workshops at Universidad de los Andes', period: '2017–2020', org: 'Uniandes', candidate: 'more', source: 'Old site (talks) + CV profile', material: 'Video of 2017 talk on Vimeo. 2020 open virtual course "PRINCIPIOS": little material, mention only' },
  { title: 'Child Development Centres, design fellow', period: '2013', org: 'Presidency of Colombia', candidate: 'more', source: 'CV profile', material: 'Drawings?' },
];

// Open questions about facts, to settle before anything is published.
export const toCheck: string[] = [
  'Global Expression Report map: year',
  'City Lab photos (NFI, Nov 2023 and Mar 2024) and Lab v2 photos: photographer credit and permission to publish',
  'Portrait (avatar_nfi): photographer credit',
  'J-Graph: workshop photos: photographer credit, and which workshop each is from (7 Sept, CCU Rogelio Salmona; 1 Oct, MAMBO)',
  'J-Graph: Casa Río Frío plan (credited in the embed to Fundación Rogelio Salmona): permission to show it',
  'SENSE work (Southbank, ASOS, L&G): the client decks carry the Spacelab brand. How should Spacelab be credited next to SENSE?',
  'Tate Modern dissertation: institution and degree name as they should appear',
  'Voto Nacional: competition result, team list, MOBO permission to show renders',
  'Jilin: open the March 2017 alignment report (over 10 MB, not readable by the Drive connector) and export the land value per route map',
  'ASOS: VR research photos (Greg has them, outside Drive)',
  'Permissions to publish client work: Spacelab/SENSE (Southbank, ASOS) and Space Syntax (Jilin, Blackfriars)',
];
