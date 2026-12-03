// PLACEHOLDER SHORTLIST. Facts come from the CV; tiers, order, tints and
// image ratios are wireframe guesses to be replaced during curation.
// Areas: always m² first, sq ft in brackets.
// `order` sets the sequence on the home page (lower = earlier); it is never shown.

export type Lang = 'en' | 'es';
export type Tier = 'featured' | 'grid' | 'more';
type T = string | { en: string; es: string };

export interface Project {
  slug: string;
  order: number;
  tier: Tier;
  title: T;
  category: T;
  year: string;
  info: [T, T][];  // each project defines its own rows
  ratio: string;   // placeholder cover aspect ratio
  tint: string;    // pale page tint
  cover?: { src: string; alt: T };                         // file in public/
  figures?: { src: string; ratio: string; alt: T; caption: T }[];
  // Written case study. Without it the page shows placeholder text.
  // Text paraphrases public sources in Greg's voice; never paste third-party text.
  body?: { standfirst: T; sections: { h: T; p: T[] }[]; source?: { label: T; url: string } };
}

export const tr = (v: T, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

const TO_ADD = { en: 'To add', es: 'Por añadir' };

const raw: Project[] = [
  {
    slug: 'city-pulse', order: 10, tier: 'featured', ratio: '3 / 2', tint: '#eef1ec', year: '2023–2025',
    cover: {
      src: 'images/city-pulse/city-lab-2024-03-a.jpg',
      alt: { en: 'Visitors around a touch table and wall screens showing City Pulse in the Norman Foster Institute City Lab', es: 'Visitantes en torno a una mesa táctil y pantallas murales con City Pulse en el City Lab del Norman Foster Institute' },
    },
    figures: [
      { src: 'images/city-pulse/city-lab-2023-11.jpg', ratio: '2 / 3',
        alt: { en: 'People exploring a city map on the City Lab touch table', es: 'Personas explorando un mapa de ciudad en la mesa táctil del City Lab' },
        caption: { en: 'The City Lab, Norman Foster Institute, Madrid, November 2023.', es: 'El City Lab, Norman Foster Institute, Madrid, noviembre de 2023.' } },
      { src: 'images/city-pulse/city-lab-2024-03-b.jpg', ratio: '2 / 3',
        alt: { en: 'A presentation in front of the City Lab wall screens', es: 'Una presentación frente a las pantallas murales del City Lab' },
        caption: { en: 'Presenting at the City Lab, March 2024.', es: 'Presentación en el City Lab, marzo de 2024.' } },
    ],
    title: { en: 'City Pulse: a sustainability diagnostic for seven European cities', es: 'City Pulse: un diagnóstico de sostenibilidad para siete ciudades europeas' },
    category: { en: 'Spatial planning', es: 'Planificación espacial' },
    info: [
      [{ en: 'Client', es: 'Cliente' }, 'Norman Foster Institute'],
      [{ en: 'Role', es: 'Rol' }, 'City Science Coordinator'],
      [{ en: 'Scope', es: 'Alcance' }, { en: '7 European cities', es: '7 ciudades europeas' }],
      [{ en: 'Funding', es: 'Financiación' }, { en: '€5M, Bloomberg Philanthropies', es: '5 M€, Bloomberg Philanthropies' }],
      [{ en: 'Years', es: 'Años' }, '2023–2025'],
      [{ en: 'Links', es: 'Enlaces' }, TO_ADD],
    ],
  },
  {
    slug: 'athens-2030', order: 20, tier: 'featured', ratio: '1 / 1', tint: '#f2efe9', year: '2024',
    title: { en: 'Athens 2030 Climate Neutrality Action Plan', es: 'Plan de Acción de Neutralidad Climática 2030 de Atenas' },
    category: { en: 'Climate policy', es: 'Política climática' },
    info: [
      [{ en: 'Client', es: 'Cliente' }, { en: 'City of Athens', es: 'Ayuntamiento de Atenas' }],
      [{ en: 'With', es: 'Con' }, 'Norman Foster Institute'],
      [{ en: 'Role', es: 'Rol' }, { en: 'Named contributor', es: 'Colaborador acreditado' }],
      [{ en: 'Diagnosis', es: 'Diagnóstico' }, { en: 'Athens 2024 City Report, January 2025', es: 'Athens 2024 City Report, enero de 2025' }],
      [{ en: 'Plan published', es: 'Plan publicado' }, { en: 'September 2024', es: 'Septiembre de 2024' }],
      [{ en: 'Framework', es: 'Marco' }, { en: "EU Mission for 100 Climate-Neutral and Smart Cities", es: 'Misión de la UE de 100 Ciudades Climáticamente Neutras e Inteligentes' }],
    ],
    body: {
      standfirst: {
        en: "Athens has committed to climate neutrality by 2030 as part of the EU's mission for 100 climate-neutral cities. With the Norman Foster Institute's 2024 cohort, we produced an urban diagnosis of the city's heat risk, and that work fed into the Action Plan the city published in September 2024.",
        es: 'Atenas se ha comprometido a ser climáticamente neutra en 2030 dentro de la misión europea de 100 ciudades neutras. Con la promoción 2024 del Norman Foster Institute elaboramos un diagnóstico urbano del riesgo de calor de la ciudad, y ese trabajo alimentó el Plan de Acción que el Ayuntamiento publicó en septiembre de 2024.',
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
          { en: "The cohort's analysis of heat vulnerability and its place-based proposals informed several of the Action Plan's recommendations, giving them a firmer evidence base and a clearer spatial focus. The work continued as a conference paper on heat-resilient streets.",
            es: 'El análisis de vulnerabilidad al calor y las propuestas localizadas de la promoción informaron varias recomendaciones del Plan de Acción, con una base empírica más sólida y un enfoque espacial más claro. El trabajo continuó en una ponencia sobre calles resilientes al calor.' },
        ] },
      ],
      source: { label: { en: 'Norman Foster Institute reports', es: 'Informes del Norman Foster Institute' }, url: 'https://normanfosterinstitute.org/publications/category/reports/' },
    },
  },
  {
    slug: 'heat-resilient-streets', order: 30, tier: 'featured', ratio: '1 / 1', tint: '#f4eeea', year: '2025',
    title: { en: 'Heat resilient streets in high-density neighbourhoods', es: 'Calles resilientes al calor en barrios de alta densidad' },
    category: { en: 'Research', es: 'Investigación' },
    info: [
      [{ en: 'Type', es: 'Tipo' }, { en: 'Conference paper', es: 'Ponencia' }],
      [{ en: 'Venue', es: 'Evento' }, 'Liveable Cities Interdisciplinary Conference, Barcelona'],
      [{ en: 'Role', es: 'Rol' }, { en: 'Contributing author', es: 'Coautor' }],
      [{ en: 'Status', es: 'Estado' }, { en: 'Forthcoming', es: 'En prensa' }],
      [{ en: 'Builds on', es: 'Parte de' }, { en: 'Athens 2024 City Report', es: 'Athens 2024 City Report' }],
    ],
    body: {
      standfirst: {
        en: 'A conference paper that takes the Athens heat work further: how streets in dense neighbourhoods can be adapted so that the people using them suffer less heat stress.',
        es: 'Una ponencia que lleva más lejos el trabajo sobre el calor en Atenas: cómo adaptar las calles de los barrios densos para que quienes las usan sufran menos estrés térmico.',
      },
      sections: [],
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
  { title: 'NFI City Lab v2: 3D model of Madrid with projected data', period: '2026', org: 'Norman Foster Institute', candidate: 'top', source: 'CV profile', material: 'Built for Bloomberg CityLab Madrid; find photos' },
  { title: 'NFI City Reports: Athens, Bilbao, San Marino', period: 'January 2025', org: 'Norman Foster Institute', candidate: 'grid', source: 'CV profile + NFI reports page', material: 'Published; abstracts on NFI site. Athens: heat and comfort metrics. Bilbao: the Bilbao Social Booster, a framework for social interaction through public space. San Marino: a 15-minute-city strategy across its regions. Pick figures' },
  { title: 'NFI master programme and urban GIS course (with Gareth Simons)', period: '2023–2025', org: 'Norman Foster Institute', candidate: 'more', source: 'CV profile', material: 'Course material; student work needs permission' },
  // Space Syntax Ltd
  { title: 'Bogotá connectivity model', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Still used in municipal planning; find maps' },
  { title: 'Astana (Nur-Sultan) connectivity-led masterplan, competition win', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Competition boards?' },
  { title: 'Blackfriars pedestrian agent-based model (TfL, Thames Water, Arup)', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Simulation stills or video' },
  { title: 'UK national multimodal connectivity model', period: '2016–2018', org: 'Space Syntax', candidate: 'top', source: 'CV profile', material: 'Network maps' },
  { title: 'Jilin Metro: route options and land value impact', period: '2016–2018', org: 'Space Syntax', candidate: 'grid', source: 'CV profile', material: 'Maps' },
  { title: 'Jilin squares', period: '2016–2018', org: 'Space Syntax', candidate: 'more', source: 'Old site (commented out)', material: 'None found' },
  { title: 'Paddington navigation and placemaking', period: '2016–2018', org: 'Space Syntax', candidate: 'more', source: 'Old site (commented out)', material: 'None found' },
  { title: 'Roundabout simplification', period: 'To confirm', org: 'To confirm', candidate: 'more', source: 'Old site (stub page)', material: 'Stub text only' },
  { title: 'Bogotá early diagnosis', period: 'To confirm', org: 'To confirm', candidate: 'more', source: 'Old site (commented out)', material: 'None found' },
  // SENSE
  { title: 'Sense of Place @ Tate Modern', period: '2018–2021', org: 'SENSE', candidate: 'grid', source: 'Old site (commented out)', material: 'None found' },
  { title: 'ASOS Studios', period: '2018–2021', org: 'SENSE', candidate: 'more', source: 'Old site (commented out)', material: 'Check client permission' },
  { title: 'Legal & General', period: '2018–2021', org: 'SENSE', candidate: 'more', source: 'Old site (commented out)', material: 'Check client permission' },
  { title: 'Southbank Centre workplace', period: '2018–2021', org: 'SENSE', candidate: 'more', source: 'Old site (commented out)', material: 'Check client permission' },
  { title: 'Building Research Unit (BRU)', period: 'To confirm', org: 'To confirm', candidate: 'more', source: 'Old site (stub page)', material: 'Stub text only' },
  // Freelance
  { title: 'Healthy Transport: street segments scored by health outcomes', period: 'ongoing', org: 'Independent R&D', candidate: 'top', source: 'CV profile', material: 'Live prototype screenshots' },
  { title: 'Tertiary road quality index, ~700 Colombian municipalities', period: '2021–', org: 'Harvard Business School (BGIE)', candidate: 'grid', source: 'CV profile', material: 'Satellite and index maps' },
  { title: 'People counting at the National Center for the Arts, ~1M visitors/year', period: '2021–', org: 'CNA Bogotá', candidate: 'grid', source: 'CV profile', material: 'Dashboards, photos' },
  { title: 'End Child Poverty spatial analysis', period: '2021–', org: 'End Child Poverty', candidate: 'grid', source: 'Old site (stub page)', material: 'Stub text only' },
  { title: 'PMST: citywide population interpolation for commuting plans', period: '2025–', org: 'EDIM / consultancies', candidate: 'more', source: 'CV profile', material: 'Maps' },
  { title: 'Tableau pipelines for 120+ post-sales managers', period: '2021–', org: 'Accenture (end client JLR)', candidate: 'more', source: 'CV profile', material: 'Likely confidential' },
  // Personal, open source, writing, talks
  { title: 'J-Graphs', period: 'To confirm', org: 'Personal', candidate: 'more', source: 'Old site (notebook + 3 images)', material: '3 images in personal_web/work/data_viz/images' },
  { title: 'OpenMapping (Space Syntax open source)', period: 'To confirm', org: 'Open source', candidate: 'more', source: 'CV profile', material: 'GitHub repo' },
  { title: 'momepy contributions', period: 'To confirm', org: 'Open source', candidate: 'more', source: 'CV profile', material: 'GitHub' },
  { title: 'Exploring Salmona (isovists.org, Salmona Fellowship)', period: '2019–2020', org: 'British Council', candidate: 'more', source: 'Old site (articles)', material: 'Published article online' },
  { title: 'Talk: FADU, Universidad Nacional del Litoral', period: 'June 2023', org: 'FADU-UNL', candidate: 'more', source: 'Old site (talks)', material: 'Remote talk; slides?' },
  { title: 'Talks and workshops at Universidad de los Andes', period: '2017–2020', org: 'Uniandes', candidate: 'more', source: 'Old site (talks) + CV profile', material: 'Video of 2017 talk on Vimeo' },
  { title: 'Child Development Centres, design fellow', period: '2013', org: 'Presidency of Colombia', candidate: 'more', source: 'CV profile', material: 'Drawings?' },
];

// Open questions about facts, to settle before anything is published.
export const toCheck: string[] = [
  'Global Expression Report map: year',
  'City Pulse / City Lab photos (NFI, Nov 2023 and Mar 2024): photographer credit and permission to publish',
  'Portrait (avatar_nfi): photographer credit',
  'Heat Resilient Streets: conference dates (NFI site shows both 15–17 and 16–18 July 2025)',
];
