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
}

export const tr = (v: T, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

const TO_ADD = { en: 'To add', es: 'Por añadir' };

const raw: Project[] = [
  {
    slug: 'city-pulse', order: 10, tier: 'featured', ratio: '4 / 3', tint: '#eef1ec', year: '2023–2025',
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
      [{ en: 'Year', es: 'Año' }, '2024'],
      [{ en: 'Document', es: 'Documento' }, TO_ADD],
    ],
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
    ],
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
      [{ en: 'Journal', es: 'Revista' }, 'Proyectos #20: Espacio Social'],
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
