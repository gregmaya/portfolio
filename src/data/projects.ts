// PLACEHOLDER SHORTLIST. Facts come from the CV; tiers, order, tints and
// image ratios are wireframe guesses to be replaced during curation.
// Areas: always m² first, sq ft in brackets.
// `order` sets the sequence on the home page (lower = earlier); it is never shown.

import { configuracionEspacial } from './articles/configuracion-espacial.ts';

export type Lang = 'en' | 'es';
export type Tier = 'featured' | 'grid' | 'more';
type T = string | { en: string; es: string };

export type Figure = { src?: string; slides?: Slide[]; compare?: [Side, Side]; embed?: string; youtube?: string; rate?: number; stills?: { src: string; ratio: string; alt: T; caption: T }[]; mratio?: string; msrc?: string; shot?: boolean; ratio: string; alt: T; caption: T };
export interface Slide { src: string; alt: T; caption: T }
export interface Side { src: string; alt: T; label: T }
// An info cell is text, or one or more links (shown as `label ↗`, separated by ·).
// A url without http(s) is a page on this site, e.g. 'projects/j-graph' (shown as `label →`).
export interface InfoLink { label: T; url: string }
type Cell = T | InfoLink[];

export interface Project {
  slug: string;
  order: number;
  tier: Tier;
  // Card only: the card and its image show on the home page, but the published site has no page
  // behind it (no link). The page still builds on the local dev server, to keep working on it.
  cardOnly?: boolean;
  title: T;
  category: T;
  year: string;
  info: [T, Cell][];  // each project defines its own rows
  ratio: string;   // placeholder cover aspect ratio
  tint: string;    // pale page tint
  // `embed` makes the cover a live tool that loads on click (the home card keeps `src`); `mratio`/`msrc` for phones.
  cover?: { src: string; alt: T; embed?: string; mratio?: string; msrc?: string };
  thumb?: string;  // square thumbnail for the More list; defaults to the cover
  // A figure is one image (`src`) or a slideshow (`slides`), placed after the section with the same index.
  // `embed` (a URL) makes it a live tool that loads only on click, with `src` as its poster;
  // `mratio` and `msrc` are its aspect ratio and poster on phones.
  // `youtube` (a video id) makes it a silent loop that plays on its own, `rate` its speed (max 2), `src` its poster.
  // `compare` (two images with the same layout: before, after) makes a drag-to-wipe figure.
  // `stills` puts two small screenshots side by side under it.
  // `shot` marks a software screenshot (gets the screen shadow). `null` leaves a section without a figure.
  // An array in place of a figure puts several figures after one section.
  figures?: (Figure | Figure[] | null)[];
  // Two small figures side by side after the text, sized so both come out the same height. `youtube` (a video id) puts a video in the slot,
  // with `src` as its poster; YouTube loads only on play.
  pair?: { src?: string; youtube?: string; ratio: string; alt: T; caption: T }[];
  // Written case study. Without it the page shows placeholder text.
  // Text paraphrases public sources in Greg's voice; never paste third-party text.
  body?: { standfirst: T; sections: { h: T; p: T[] }[]; source?: { label: T; url: string } };
  // A published article shown in full: the original text and a translation, each in a section that opens on click.
  article?: Article;
}

// Article text: paragraphs (*word* = italic, ^n = footnote mark) and figures, in the original language and in translation.
export interface ArticleFig { src: string; ratio: string; alt: T; caption: T }
export type Block = string | ArticleFig;
// A printed page of the journal. n = printed page number; label = what to call a page without one.
export interface PrintPage { src: string; n?: number; label?: T; alt: T }
// pages: the printed pages in reading order, shown as a magazine you turn. The first
// page opens the book on its own (a right-hand page); the rest go in facing pairs.
export interface Article { original: Lang; es: Block[]; en: Block[]; notes?: { es: string[]; en: string[] }; pages?: PrintPage[]; pageRatio?: string; source?: T; pdf?: string }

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
      { youtube: 'T0b7jpv4kd4', rate: 2, src: 'images/city-lab/city-pulse/loop-poster.webp', ratio: '16 / 9',
        alt: { en: 'Screen recording of City Pulse: Barcelona compared across six themes on hexagon maps', es: 'Grabación de pantalla de City Pulse: Barcelona comparada en seis temas sobre mapas hexagonales' },
        caption: { en: 'City Pulse, the working tool. Screen recording at twice the speed.', es: 'City Pulse, la herramienta en uso. Grabación de pantalla al doble de velocidad.' },
        stills: [
          { src: 'images/city-lab/city-pulse/4-dive-in.webp', ratio: '16 / 9',
            alt: { en: 'Two areas selected on a map and compared on granularity of urban fabric', es: 'Dos zonas seleccionadas en un mapa y comparadas por granularidad del tejido urbano' },
            caption: { en: 'Prototype: two places compared on one theme.', es: 'Prototipo: dos lugares comparados en un tema.' } },
          { src: 'images/city-lab/city-pulse/5-theme-models.webp', ratio: '16 / 9',
            alt: { en: 'Two theme maps with histograms and a k-means cluster scatter plot', es: 'Dos mapas temáticos con histogramas y un diagrama de dispersión de clusters k-means' },
            caption: { en: 'Prototype: neighbourhoods clustered on two themes.', es: 'Prototipo: barrios agrupados según dos temas.' } },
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
    // Greg's own ongoing R&D (CV: "Healthy Transport, ongoing R&D prototype"). Facts from the live tool's text and the
    // repo README (github.com/gregmaya/healthy-transport). Images: the tool's own narrative illustrations
    // (web/images/narrative, base + layer composites) and its "sweet spot" chart. The live map views carry
    // "API KEY REQUIRED" basemap watermarks, so none are used here until that is fixed.
    slug: 'healthy-transport', order: 15, tier: 'featured', cardOnly: true, // page still in progress (Greg, Dec 2026)
    ratio: '1 / 1', tint: '#eef2f5', year: '2026–',
    title: { en: 'Healthy Transport: where a bus stop does the most good', es: 'Healthy Transport: dónde una parada de bus hace más bien' },
    category: { en: 'Transport and health', es: 'Transporte y salud' },
    cover: {
      src: 'images/healthy-transport/cover.webp',
      alt: { en: 'Axonometric of a Nørrebro street block in white, with a park in green: two homes marked in orange and the dashed walk from each to a bus stop marked in blue', es: 'Axonometría de unas manzanas de Nørrebro en blanco, con un parque en verde: dos viviendas marcadas en naranja y el recorrido a pie de cada una hasta una parada de bus marcada en azul' },
    },
    figures: [
      { src: 'images/healthy-transport/walking-times.webp', ratio: '1252 / 848',
        alt: { en: 'The same Nørrebro blocks with the areas within 5, 10 and 15 minutes’ walk of the bus stop shaded in deepening blue', es: 'Las mismas manzanas de Nørrebro con las zonas a 5, 10 y 15 minutos a pie de la parada sombreadas en azul cada vez más intenso' },
        caption: { en: 'Five, ten and fifteen minutes’ walk from one stop, along the streets.', es: 'Cinco, diez y quince minutos a pie desde una parada, por las calles.' } },
      { src: 'images/healthy-transport/sweet-spot.webp', ratio: '1140 / 830',
        alt: { en: 'Chart of health benefit against walking time to a stop: three bell curves for children, elderly and working-age people, falling to zero at 7, 8 and 10 minutes; walks that are too short give no benefit, walks that are too long put people off', es: 'Gráfico del beneficio para la salud según el tiempo de caminata hasta una parada: tres curvas de campana para niños, mayores y población en edad de trabajar, que llegan a cero a los 7, 8 y 10 minutos; las caminatas muy cortas no aportan beneficio y las muy largas disuaden' },
        caption: { en: 'One benefit curve per group. Children’s benefit ends at about 7 minutes, the elderly’s at 8, working-age adults’ at 10.', es: 'Una curva de beneficio por grupo. El de los niños termina hacia los 7 minutos, el de los mayores a los 8 y el de los adultos en edad de trabajar a los 10.' } },
      null,
      null,
      null,
    ],
    info: [
      [{ en: 'Type', es: 'Tipo' }, { en: 'Independent R&D, ongoing prototype', es: 'I+D independiente, prototipo en curso' }],
      [{ en: 'Place', es: 'Lugar' }, { en: 'Nørrebro, Copenhagen', es: 'Nørrebro, Copenhague' }],
      [{ en: 'Working now', es: 'Funciona ya' }, { en: 'Bus stops', es: 'Paradas de bus' }],
      [{ en: 'In progress', es: 'En curso' }, { en: 'Rail, cycling, green spaces', es: 'Tren, bicicleta, zonas verdes' }],
      [{ en: 'Tools', es: 'Herramientas' }, 'Python (pandas, GeoPandas, scikit-learn) · CitySeer · MapLibre GL JS'],
      [{ en: 'Data', es: 'Datos' }, { en: 'SDFI (Dataforsyningen) · Open Data DK · Statistics Denmark · City of Copenhagen · OpenStreetMap', es: 'SDFI (Dataforsyningen) · Open Data DK · Estadísticas de Dinamarca · Ayuntamiento de Copenhague · OpenStreetMap' }],
      [{ en: 'Links', es: 'Enlaces' }, [
        { label: { en: 'Open the tool', es: 'Abrir la herramienta' }, url: 'https://gregmaya.github.io/healthy-transport/' },
        { label: { en: 'Code', es: 'Código' }, url: 'https://github.com/gregmaya/healthy-transport' },
      ]],
    ],
    body: {
      standfirst: {
        en: 'Where a bus stop sits on a street decides how far people walk to reach it, and that walk is exercise. Healthy Transport is a prototype that scores every stretch of Nørrebro’s bus routes by the health benefit a stop there would bring to the people who live around it, so planners can weigh health alongside the usual criteria.',
        es: 'El lugar de una parada de bus en la calle decide cuánto camina la gente para llegar a ella, y esa caminata es ejercicio. Healthy Transport es un prototipo que puntúa cada tramo de las rutas de bus de Nørrebro según el beneficio para la salud que una parada allí traería a quienes viven alrededor, para que la salud pese junto a los criterios de siempre.',
      },
      sections: [
        { h: { en: 'Ten minutes, twice a day', es: 'Diez minutos, dos veces al día' }, p: [
          { en: 'The WHO asks for 150 minutes of moderate activity a week. Ten minutes of brisk walking to a stop and back, twice a day, gets most people there. A stop placed too close gives too little walking to count; one placed too far and people stop taking the bus. And the route between home and stop matters too: walking through green space adds to the benefit.',
            es: 'La OMS pide 150 minutos de actividad moderada a la semana. Diez minutos de caminata a buen paso hasta una parada y de vuelta, dos veces al día, llevan a la mayoría hasta ahí. Una parada demasiado cerca da muy poca caminata para contar; demasiado lejos y la gente deja de usar el bus. Y el camino entre la casa y la parada también importa: caminar por zonas verdes suma beneficio.' },
        ] },
        { h: { en: 'Different people, different distances', es: 'Distintas personas, distintas distancias' }, p: [
          { en: 'A retired resident and a commuter do not walk the same distance happily. The model gives children, the elderly and working-age adults each their own benefit curve, peaking at a different walking time and falling to zero at a different threshold. So the answer is a band of good locations rather than a single best point: the question becomes where the most people benefit the most.',
            es: 'Un jubilado y alguien que va a trabajar no caminan a gusto la misma distancia. El modelo da a niños, mayores y adultos en edad de trabajar su propia curva de beneficio, con el máximo en un tiempo de caminata distinto y el final en un umbral distinto. Así la respuesta es una franja de buenos lugares y no un único punto óptimo: la pregunta pasa a ser dónde se beneficia más gente, y más.' },
        ] },
        { h: { en: 'Streets, not addresses', es: 'Calles, no direcciones' }, p: [
          { en: 'Planners act on the street, so the score sits on the street: every 20 m segment of the pedestrian network that lies on a bus route. Behind it, population is placed at building level, at more than 11,000 entrances, using dwelling types and sub-district figures instead of census-zone averages. A coloured street network is something a transport planner can read and act on; a ranked list of addresses is not.',
            es: 'Los planificadores actúan sobre la calle, así que la puntuación está en la calle: cada tramo de 20 m de la red peatonal que pasa por una ruta de bus. Detrás, la población se ubica a nivel de edificio, en más de 11.000 portales, a partir de tipologías de vivienda y cifras por barrio en lugar de promedios por zona censal. Una red de calles coloreada es algo que un planificador de transporte puede leer y usar; una lista ordenada de direcciones, no.' },
        ] },
        { h: { en: 'Two scores, side by side', es: 'Dos puntuaciones, una junto a otra' }, p: [
          { en: 'Each segment carries two scores. The catchment score is network geometry alone: how much street can be reached from that point. The health score weights that reach by who actually lives nearby, with low, mid and high population scenarios. Neither is enough on its own to move a stop. A low health score near a university or a hospital can still be the right place, because those serve people who do not live next door.',
            es: 'Cada tramo lleva dos puntuaciones. La de cobertura es solo geometría de la red: cuánta calle se alcanza desde ese punto. La de salud pondera ese alcance por quién vive realmente cerca, con escenarios de población bajo, medio y alto. Ninguna basta por sí sola para mover una parada. Una puntuación de salud baja junto a una universidad o un hospital puede seguir siendo el lugar correcto, porque sirven a gente que no vive al lado.' },
        ] },
        { h: { en: 'Next', es: 'Lo que sigue' }, p: [
          { en: 'Bus stops are working. Rail comes next, scored at each station entrance, since a station cannot move along its line the way a bus stop can. Cycling and access to green space follow.',
            es: 'Las paradas de bus ya funcionan. Sigue el tren, puntuado en cada acceso de estación, porque una estación no puede moverse a lo largo de su línea como una parada de bus. Después vienen la bicicleta y el acceso a zonas verdes.' },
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
    slug: 'athens-2024-report', order: 63, tier: 'grid', ratio: '1 / 1', tint: '#f4eeea', year: '2025',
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
    slug: 'city-reports', order: 61, tier: 'grid', ratio: '3 / 4', tint: '#eef0f2', year: '2026',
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
    slug: 'bogota-atlas', order: 62, tier: 'grid', ratio: '4 / 3', tint: '#edf0ee', year: '2026',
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
        caption: { en: 'Two versions of a flat, compared side by side with their measures.', es: 'Dos versiones de una vivienda, comparadas lado a lado con sus medidas.' } },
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
    slug: 'tate-modern', order: 57, tier: 'grid', ratio: '4 / 3', tint: '#f2efec', year: '2016',
    title: { en: 'Sense of place at Tate Modern: measuring where a building speaks for itself', es: 'El sentido de lugar en la Tate Modern: medir dónde un edificio habla por sí mismo' },
    category: { en: 'Space Syntax research', es: 'Investigación en Space Syntax' },
    // Source: Dissertation_Greg_2016.pdf and its figure files (Drive: TATE MODERN _Syntax_Thesis).
    // Staged but unused: Venn diagram, level 1 convex break-up + J-graph (portfolio-material/tate-modern).
    cover: {
      src: 'images/tate-modern/switch-house-chimney.webp',
      alt: { en: 'Tate Modern against a clear sky: the chimney and the glass Light Beam of the Boiler House, and the stepped brick Switch House on the right', es: 'La Tate Modern contra un cielo despejado: la chimenea y la caja de vidrio de la Boiler House, y a la derecha la Switch House escalonada en ladrillo' },
    },
    figures: [
      { src: 'images/tate-modern/vga-integration-ntm.webp', ratio: '2400 / 1105',
        alt: { en: 'Six floor plans of Tate Modern coloured by visual integration, from blue (segregated) to red (integrated); the Turbine Hall on level 0 is the reddest area', es: 'Seis plantas de la Tate Modern coloreadas por integración visual, de azul (segregado) a rojo (integrado); la Turbine Hall en el nivel 0 es la zona más roja' },
        caption: { en: 'Visual integration with the Switch House open, levels 0 to 4 and 10 (VGA, 70 cm grid). Red is most integrated, blue least. The Turbine Hall holds the integration core; the galleries are the most segregated rooms.', es: 'Integración visual con la Switch House abierta, niveles 0 a 4 y 10 (VGA, retícula de 70 cm). El rojo es lo más integrado, el azul lo menos. La Turbine Hall concentra el núcleo de integración; las salas son lo más segregado.' } },
      { src: 'images/tate-modern/intelligibility-buffer-ntm.webp', ratio: '2400 / 1125',
        alt: { en: 'The same six plans with small clusters of blue, grey and black cells marking the points closest to the intelligibility regression line', es: 'Las mismas seis plantas con pequeños grupos de celdas azules, grises y negras que marcan los puntos más cercanos a la recta de inteligibilidad' },
        caption: { en: 'The intelligibility buffer: the 5% (blue), 10% (grey) and 15% (black) of points closest to the regression line. They cluster in concourses, the Turbine Hall and a few views instead of spreading through the building.', es: 'El buffer de inteligibilidad: el 5 % (azul), el 10 % (gris) y el 15 % (negro) de los puntos más cercanos a la recta de regresión. Se agrupan en vestíbulos, la Turbine Hall y algunas visuales en vez de repartirse por el edificio.' } },
      { src: 'images/tate-modern/intervisibility-level0.webp', ratio: '1772 / 1659',
        alt: { en: 'Justified graph of level 0 with nodes labelled A to D, Boiler House in blue and Switch House in orange, overlaid with a dense web of dotted lines for every visual link', es: 'Grafo justificado del nivel 0 con nodos etiquetados de A a D, la Boiler House en azul y la Switch House en naranja, cubierto por una red densa de líneas punteadas para cada enlace visual' },
        caption: { en: 'Level 0 as a justified graph. Solid lines are the ways you can walk between convex spaces; dotted lines are what you can see from one to another. Top left, the visual links alone.', es: 'El nivel 0 como grafo justificado. Las líneas continuas son los pasos entre espacios convexos; las punteadas, lo que se ve de uno a otro. Arriba a la izquierda, solo los enlaces visuales.' } },
      { src: 'images/tate-modern/in-situ-narratives.webp', ratio: '2400 / 1118',
        alt: { en: 'Six plans with artworks in grey and the in situ narratives in two shades of orange, concentrated along windows, the bridges and the level 10 viewing platform', es: 'Seis plantas con las obras en gris y las narrativas in situ en dos tonos de naranja, concentradas junto a ventanas, los puentes y el mirador del nivel 10' },
        caption: { en: 'In situ narratives, strong (dark orange) and weak (light orange), against the artworks (grey) as hung in the first weeks after the extension opened.', es: 'Narrativas in situ, fuertes (naranja oscuro) y débiles (naranja claro), frente a las obras (gris) tal como estaban colgadas en las primeras semanas tras la apertura de la ampliación.' } },
      { src: 'images/tate-modern/hourly-occupancy.webp', ratio: '2400 / 1574',
        alt: { en: 'Stacked bars per hour for a weekend and a weekday, Switch House above the axis and Boiler House below, split into adopted, in situ, mixed and neutral areas', es: 'Barras apiladas por hora para un fin de semana y un día laborable, la Switch House sobre el eje y la Boiler House debajo, divididas en zonas adoptadas, in situ, mixtas y neutras' },
        caption: { en: 'People counted every hour, Switch House above the line and Boiler House below, by type of area. The in situ share (orange) holds steadier through the day than the adopted share (dark grey).', es: 'Personas contadas cada hora, la Switch House sobre la línea y la Boiler House debajo, por tipo de zona. La parte in situ (naranja) se mantiene más estable durante el día que la adoptada (gris oscuro).' } },
    ],
    pair: [
      { src: 'images/tate-modern/intelligibility-scatter-ntm.webp', ratio: '800 / 533',
        alt: { en: 'Scatter plot of visual integration against connectivity, Boiler House points in blue and Switch House in red, with a regression line, R² 0.535', es: 'Diagrama de dispersión de integración visual frente a conectividad, puntos de la Boiler House en azul y de la Switch House en rojo, con recta de regresión, R² 0,535' },
        caption: { en: 'Intelligibility with the Switch House: R² 0.535, up from 0.452.', es: 'Inteligibilidad con la Switch House: R² 0,535, frente a 0,452.' } },
      { src: 'images/tate-modern/b3-b4.webp', ratio: '1599 / 920',
        alt: { en: 'Two diagrams of a B-type space: B3 with two access links and one dotted visual link; B4 adds a dotted ring for a view outside', es: 'Dos diagramas de un espacio tipo B: B3 con dos enlaces de acceso y uno visual punteado; B4 añade un anillo punteado por una vista al exterior' },
        caption: { en: 'The suffix: B3 counts one extra space in view, B4 a view outside as well.', es: 'El sufijo: B3 suma un espacio a la vista; B4, además, una vista al exterior.' } },
    ],
    info: [
      [{ en: 'Led to', es: 'Dio lugar a' }, [{ label: 'J-Graph', url: 'projects/j-graph' }]],
      [{ en: 'Type', es: 'Tipo' }, { en: 'MSc dissertation', es: 'Tesis de máster' }],
      [{ en: 'Institution', es: 'Institución' }, 'The Bartlett School of Architecture, UCL'],
      [{ en: 'Degree', es: 'Título' }, 'MSc Built Environment: Spatial Design: Architecture and Cities'],
      [{ en: 'Building', es: 'Edificio' }, { en: 'Tate Modern, London, with the Switch House extension, 24,700 m² (266,000 sq ft), opened June 2016', es: 'Tate Modern, Londres, con la ampliación de la Switch House, 24.700 m² (266.000 sq ft), abierta en junio de 2016' }],
      [{ en: 'Methods', es: 'Métodos' }, { en: 'VGA, intelligibility, convex break-up, justified graphs, isovists, snapshot observation', es: 'VGA, inteligibilidad, descomposición convexa, grafos justificados, isovistas, observación por instantáneas' }],
      [{ en: 'Fieldwork', es: 'Trabajo de campo' }, { en: 'Weekly shifts as a volunteer Visitor Host, from April 2016', es: 'Turnos semanales como anfitrión voluntario de visitantes, desde abril de 2016' }],
      [{ en: 'Year', es: 'Año' }, '2016'],
    ],
    body: {
      standfirst: {
        en: 'People talk about a building\'s sense of place as a feeling. For my MSc dissertation I tried to locate it instead: which spaces in Tate Modern refer back to the building itself, and how visitors behave in them. The Switch House opened halfway through the work, so I could measure the same museum before and after its extension.',
        es: 'Del sentido de lugar de un edificio se suele hablar como de una sensación. En mi tesis de máster intenté localizarlo: qué espacios de la Tate Modern remiten al propio edificio y cómo se comportan los visitantes en ellos. La Switch House abrió a mitad del trabajo, así que pude medir el mismo museo antes y después de su ampliación.',
      },
      sections: [
        { h: { en: 'One museum, measured twice', es: 'Un museo medido dos veces' }, p: [
          { en: 'Tate Modern was planned for about 1.8 million visitors a year and was getting 5.7 million by 2014. Herzog & de Meuron\'s answer was the Switch House, a ten-storey brick extension over the old oil tanks, joined to the Boiler House at levels 0, 1 and 4. I built two visibility models on the same 70 cm grid, one of the original museum and one with the extension, and compared them.',
            es: 'La Tate Modern se pensó para unos 1,8 millones de visitantes al año y en 2014 recibía 5,7 millones. La respuesta de Herzog & de Meuron fue la Switch House, una ampliación de ladrillo de diez plantas sobre los antiguos tanques de petróleo, unida a la Boiler House en los niveles 0, 1 y 4. Construí dos modelos de visibilidad sobre la misma retícula de 70 cm, uno del museo original y otro con la ampliación, y los comparé.' },
          { en: 'From April 2016 I also worked weekly shifts as a volunteer Visitor Host. That gave me hours of watching how people actually moved, and access to some of the museum\'s own figures: 44% of visitors came in by the river entrance and only 13% through the Turbine Hall, which was designed as the main door.',
            es: 'Desde abril de 2016 hice además turnos semanales como anfitrión voluntario de visitantes. Eso me dio horas de observar cómo se movía la gente de verdad y acceso a algunas cifras del propio museo: el 44 % de los visitantes entraba por la puerta del río y solo el 13 % por la Turbine Hall, que se diseñó como entrada principal.' },
        ] },
        { h: { en: 'Where local and global agree', es: 'Donde lo local y lo global coinciden' }, p: [
          { en: 'Intelligibility compares how connected a point is locally with how integrated it is in the whole building. Adding the Switch House raised it from R² 0.452 to 0.535. Larger buildings stacked over many floors usually lose intelligibility, so the three links between the wings were doing real work.',
            es: 'La inteligibilidad compara lo conectado que está un punto en su entorno con lo integrado que está en todo el edificio. Con la Switch House subió de R² 0,452 a 0,535. Los edificios grandes apilados en muchas plantas suelen perder inteligibilidad, así que los tres enlaces entre las alas estaban cumpliendo su función.' },
          { en: 'Then the experiment. If a point sits close to the regression line, what you see from it matches its place in the whole. I drew a buffer around the line and took the 5%, 10% and 15% of points closest to it, expecting them to scatter evenly through the building. They clustered instead, and stayed in the same kinds of space at every threshold. After the extension, the share falling in weakly programmed areas such as concourses and foyers rose by more than 10%, while over 75% of the points stayed in the old building.',
            es: 'Después, el experimento. Si un punto está cerca de la recta de regresión, lo que se ve desde él coincide con su lugar en el conjunto. Tracé un buffer alrededor de la recta y tomé el 5 %, el 10 % y el 15 % de los puntos más cercanos, esperando que se repartieran por todo el edificio. En cambio se agruparon, y en los mismos tipos de espacio con cualquier umbral. Tras la ampliación, la parte que caía en zonas poco programadas, como vestíbulos y recorridos, subió más de un 10 %, mientras que más del 75 % de los puntos seguía en el edificio antiguo.' },
        ] },
        { h: { en: 'Counting what each space can see', es: 'Contar lo que cada espacio ve' }, p: [
          { en: 'I broke every public floor into convex spaces and drew a justified graph for each level. Both wings are built on rings of C-type spaces, in the galleries and in the circulation. The difference is order: the gallery rings have one start, one end and one direction, and the rings outside them don\'t.',
            es: 'Dividí cada planta pública en espacios convexos y dibujé un grafo justificado por nivel. Las dos alas se apoyan en anillos de espacios tipo C, tanto en las salas como en la circulación. La diferencia está en el orden: los anillos de las salas tienen un principio, un final y una dirección, y los de fuera no.' },
          { en: 'The standard A–D types only count the ways in and out, so I added a suffix for what a space can see. A B space with its two doorways and one other space in view becomes B3; if it also sees outside, B4. With the visual links drawn, the C and D spaces turned out to gather most of the views on every floor, and the Switch House looked outward much more than the Boiler House. Those dotted visual links are where the visibility layer in J-Graph comes from.',
            es: 'Los tipos A–D habituales solo cuentan las entradas y salidas, así que añadí un sufijo para lo que un espacio ve. Un espacio B con sus dos accesos y otro espacio a la vista pasa a ser B3; si además ve el exterior, B4. Con los enlaces visuales dibujados, resultó que los espacios C y D concentran la mayoría de las visuales en todas las plantas, y que la Switch House mira hacia fuera mucho más que la Boiler House. De esos enlaces visuales punteados viene la capa de visibilidad de J-Graph.' },
        ] },
        { h: { en: 'Two kinds of narrative', es: 'Dos tipos de narrativa' }, p: [
          { en: 'A museum tells two stories at once. I called the artworks\' story adopted, and the building\'s own in situ: a view out through the façade, the bridge over the Turbine Hall, the viewing platform on level 10. I mapped every artwork hung in the first weeks after the opening, and every element that stops you walking but lets you see, each with an isovist and a strength. The overlaps, where art and architecture share a space without drowning each other out, happened mostly in the concourses, on level 4 and in the Turbine Hall, exactly where the two wings meet.',
            es: 'Un museo cuenta dos historias a la vez. A la de las obras la llamé adoptada, y a la del propio edificio, in situ: una vista a través de la fachada, el puente sobre la Turbine Hall, el mirador del nivel 10. Mapeé cada obra expuesta en las primeras semanas tras la apertura, y cada elemento que impide el paso pero deja ver, cada uno con una isovista y una intensidad. Los solapes, donde el arte y la arquitectura comparten un espacio sin taparse, se dieron sobre todo en los vestíbulos, en el nivel 4 y en la Turbine Hall, justo donde se tocan las dos alas.' },
        ] },
        { h: { en: 'Counting people', es: 'Contar personas' }, p: [
          { en: 'Two snapshot rounds covered the whole building, and two days of hourly snapshots, one weekday and one weekend, added 18 more. 86% of the people recorded were standing or walking, so the place was busy and on the move. Over 39% stood in neutral areas reached by neither kind of narrative. The in situ areas held similar densities wherever they were and the steadiest numbers through the day, and with the adopted areas they had the most even mix of sitting, standing and walking. Rhythm differed by wing too: the Switch House\'s lifts release visitors in pulses, while the Boiler House escalators keep them flowing.',
            es: 'Dos rondas de instantáneas cubrieron todo el edificio, y dos días de instantáneas cada hora, uno laborable y otro de fin de semana, sumaron 18 más. El 86 % de las personas registradas estaba de pie o caminando: un lugar concurrido y en movimiento. Más del 39 % estaba en zonas neutras, sin ningún tipo de narrativa. Las zonas in situ tenían densidades parecidas estuvieran donde estuvieran y las cifras más estables durante el día, y junto con las adoptadas, la mezcla más pareja de gente sentada, de pie y caminando. El ritmo también cambiaba según el ala: los ascensores de la Switch House sueltan a los visitantes a oleadas, y las escaleras mecánicas de la Boiler House los mantienen en flujo continuo.' },
        ] },
        { h: { en: 'What it found', es: 'Qué encontró' }, p: [
          { en: 'Sense of place at Tate Modern is not everywhere. It gathers in the weakly programmed spaces, where the building is free to refer back to itself, and it shows up as low density, a varied mix of activity and steady occupancy. The galleries, tightly sequenced by the curators, have little of it.',
            es: 'El sentido de lugar en la Tate Modern no está en todas partes. Se concentra en los espacios poco programados, donde el edificio puede remitir a sí mismo, y se manifiesta en densidades bajas, actividades variadas y una ocupación estable. Las salas, con su secuencia muy marcada por los curadores, tienen poco.' },
          { en: 'The methods mattered more than the answer. Reading a regression as a filter, adding what a space can see to what it connects to, and mapping narratives as areas were all small changes to standard Space Syntax tools. The visual links are the one that stayed with me.',
            es: 'Los métodos importaron más que la respuesta. Leer una regresión como un filtro, sumar lo que un espacio ve a lo que conecta y mapear las narrativas como áreas fueron pequeños cambios a herramientas habituales de Space Syntax. De todo eso, los enlaces visuales son lo que me quedó.' },
        ] },
      ],
    },
  },
  {
    slug: 'roundabouts', order: 58, tier: 'more', ratio: '460 / 448', tint: '#eff0ee', year: '2022',
    title: { en: 'Roundabout simplification: one junction, one node (Google Summer of Code 2022)', es: 'Simplificación de glorietas: un cruce, un nodo (Google Summer of Code 2022)' },
    category: { en: 'Open source', es: 'Código abierto' },
    // Sources: pysal/momepy PRs #371, #392, #396, #465, #727, #777; gregmaya/gsoc2022_network_simpl README.
    // Figures are the 2022 notebook outputs (small originals: kept at native size). Unused: fig1 (input network), flowchart_2.
    thumb: 'images/roundabouts/thumb.webp',
    cover: {
      src: 'images/roundabouts/chamberi-network.webp',
      alt: { en: 'The street network of Chamberí, Madrid, in black, with the original roundabout geometry showing in red where it was simplified', es: 'La red de calles de Chamberí, Madrid, en negro, con la geometría original de las glorietas en rojo donde se simplificó' },
    },
    figures: [
      { src: 'images/roundabouts/seven-roundabouts.webp', ratio: '1379 / 394',
        alt: { en: 'Seven close-ups of roundabouts: the original ring and its approaches in red, the simplified lines meeting at a single centre point in black', es: 'Siete detalles de glorietas: el anillo original y sus accesos en rojo, las líneas simplificadas que se encuentran en un único punto central en negro' },
        caption: { en: 'The seven roundabouts simplified in Chamberí with the default settings. Red is the original geometry; black is the result, every approach extended to one centre point.', es: 'Las siete glorietas simplificadas en Chamberí con los parámetros por defecto. En rojo, la geometría original; en negro, el resultado, con cada acceso prolongado hasta un único punto central.' } },
      { src: 'images/roundabouts/circular-compactness.webp', ratio: '1070 / 465',
        alt: { en: 'Two maps of the polygons between streets: left coloured by circular compactness from pink to green; right in grey with the few polygons above the threshold in green', es: 'Dos mapas de los polígonos entre calles: a la izquierda coloreados por compacidad circular de rosa a verde; a la derecha en gris, con los pocos polígonos por encima del umbral en verde' },
        caption: { en: 'Left: every space enclosed by streets, coloured by circular compactness. Right: the few above the 0.7 threshold, which become candidate roundabouts.', es: 'Izquierda: cada espacio cerrado por calles, coloreado por compacidad circular. Derecha: los pocos que superan el umbral de 0,7 y pasan a ser glorietas candidatas.' } },
      { src: 'images/roundabouts/false-negatives.webp', ratio: '959 / 371',
        alt: { en: 'Two close-ups: a roundabout cut through by a road and split into several polygons, and a roundabout whose polygon scores 0.676, just under the threshold', es: 'Dos detalles: una glorieta atravesada por una calle y partida en varios polígonos, y otra cuyo polígono puntúa 0,676, justo por debajo del umbral' },
        caption: { en: 'Two roundabouts it missed. Left, a road runs straight through it and splits it into three polygons. Right, it scores 0.676, just under the threshold.', es: 'Dos glorietas que no detectó. A la izquierda, una calle la atraviesa y la parte en tres polígonos. A la derecha, puntúa 0,676, justo por debajo del umbral.' } },
      { src: 'images/roundabouts/flowchart-junctions.webp', ratio: '1024 / 768',
        alt: { en: 'Flowchart: from polygonised edges, roundabout simplification (merged) feeds single, grouped and two-sided junction simplifications, marked as under development or suggested', es: 'Diagrama de flujo: a partir de las calles poligonizadas, la simplificación de glorietas (integrada) alimenta las simplificaciones de cruces simples, agrupados y de dos lados, marcadas como en desarrollo o sugeridas' },
        caption: { en: 'The plan I left at the end of the summer. Green was merged into momepy, yellow was in draft, orange was suggested.', es: 'El plan que dejé al final del verano. En verde, lo integrado en momepy; en amarillo, lo que estaba en borrador; en naranja, lo sugerido.' } },
    ],
    info: [
      [{ en: 'Links', es: 'Enlaces' }, [
        { label: { en: 'Notebook', es: 'Cuaderno' }, url: 'https://github.com/pysal/momepy/blob/a7ba4a2/docs/user_guide/preprocessing/roundabout_simplification.ipynb' },
        { label: { en: 'Pull request', es: 'Pull request' }, url: 'https://github.com/pysal/momepy/pull/371' },
        { label: { en: 'GSoC repo', es: 'Repo GSoC' }, url: 'https://github.com/gregmaya/gsoc2022_network_simpl' },
        { label: 'neatnet', url: 'https://uscuni.org/neatnet' },
      ]],
      [{ en: 'Programme', es: 'Programa' }, 'Google Summer of Code 2022, PySAL'],
      [{ en: 'Library', es: 'Librería' }, 'momepy'],
      [{ en: 'Mentors', es: 'Mentores' }, 'Martin Fleischmann, James Gaboardi, Andres Morfin Veytia'],
      [{ en: 'Stack', es: 'Tecnología' }, 'Python · GeoPandas · Shapely · momepy · OSMnx'],
      [{ en: 'Merged', es: 'Integrado' }, { en: 'September 2022', es: 'Septiembre de 2022' }],
      [{ en: 'Status', es: 'Estado' }, { en: 'Deprecated in December 2025 and removed in October 2026, superseded by neatnet', es: 'Obsoleta desde diciembre de 2025 y retirada en octubre de 2026, sustituida por neatnet' }],
    ],
    body: {
      standfirst: {
        en: 'Street data is drawn for traffic. A roundabout arrives as a ring of four or more nodes when, for the shape of a city, it is one junction, and that skews any measure built on topology, from centrality to node density. In the summer of 2022 I wrote a function for momepy, the Python library for urban morphology, that turns each roundabout back into a single node.',
        es: 'Los datos de calles se dibujan pensando en el tráfico. Una glorieta llega como un anillo de cuatro o más nodos cuando, para la forma de la ciudad, es un solo cruce, y eso sesga cualquier medida basada en la topología, de la centralidad a la densidad de nodos. En el verano de 2022 escribí una función para momepy, la librería de Python para morfología urbana, que devuelve cada glorieta a un único nodo.',
      },
      sections: [
        { h: { en: 'How it works', es: 'Cómo funciona' }, p: [
          { en: 'The method uses geometry alone, so it works on any source once the network is topologically clean and in a projected coordinate system. The streets are polygonised into the spaces they enclose. Roundabouts enclose small, round spaces, so polygons scoring above a circular compactness threshold become candidates. Each candidate gets a centre point, the streets arriving at it are found and extended to that point, and the ring is dropped. Small triangular islands at the approaches can be absorbed into the same junction.',
            es: 'El método solo usa geometría, así que funciona con cualquier fuente siempre que la red esté topológicamente limpia y en un sistema de coordenadas proyectado. Las calles se poligonizan en los espacios que encierran. Las glorietas encierran espacios pequeños y redondos, así que los polígonos que superan un umbral de compacidad circular pasan a ser candidatos. Cada candidato recibe un punto central, se buscan las calles que llegan a él y se prolongan hasta ese punto, y el anillo desaparece. Las pequeñas isletas triangulares de los accesos pueden sumarse al mismo cruce.' },
          { en: 'The example notebook runs it on the drivable streets of Chamberí in Madrid, downloaded from OpenStreetMap. With the defaults it simplifies seven roundabouts, most of them together with their incoming streets.',
            es: 'El cuaderno de ejemplo lo aplica a las calles para coches de Chamberí, en Madrid, descargadas de OpenStreetMap. Con los parámetros por defecto simplifica siete glorietas, la mayoría junto con las calles que llegan a ellas.' },
        ] },
        { h: { en: 'Choosing what counts as round', es: 'Decidir qué cuenta como redondo' }, p: [
          { en: 'Everything hangs on one number. Circular compactness compares a polygon\'s area with that of the smallest circle around it, so a perfect circle scores 1. The default threshold is 0.7, and in a dense grid like Chamberí very few spaces get anywhere near it.',
            es: 'Todo depende de un número. La compacidad circular compara el área de un polígono con la del círculo más pequeño que lo contiene, así que un círculo perfecto puntúa 1. El umbral por defecto es 0,7, y en una trama densa como la de Chamberí muy pocos espacios se acercan.' },
        ] },
        { h: { en: 'Where it fails', es: 'Dónde falla' }, p: [
          { en: 'I wrote up the misses in the notebook as well. Some roundabouts are crossed by another road, which splits them into several polygons, none of them round. Others are simply not round enough: one in Chamberí scores 0.676. Lowering the threshold to 0.65 catches 13 instead of seven but lets in false positives, so the notebook leaves the trade-off to the user and says so.',
            es: 'En el cuaderno documenté también los fallos. Algunas glorietas las cruza otra calle, que las parte en varios polígonos, ninguno redondo. Otras sencillamente no son lo bastante redondas: una en Chamberí puntúa 0,676. Bajar el umbral a 0,65 detecta 13 en vez de siete, pero deja pasar falsos positivos, así que el cuaderno deja el equilibrio en manos del usuario y lo dice.' },
        ] },
        { h: { en: 'After the summer', es: 'Después del verano' }, p: [
          { en: 'Roundabouts were the first case of a larger problem: complex junctions, dual carriageways and parallel streets that traffic data draws as several lines. I left a flowchart of the next steps and two draft pull requests with helper functions for single and grouped junctions, which were closed without merging. The mentors had made room for a second student on what was planned as a one-person project, and I worked alongside Gabriel Agostini, who was taking a network-based approach to the same problem.',
            es: 'Las glorietas eran el primer caso de un problema mayor: cruces complejos, calzadas dobles y calles paralelas que los datos de tráfico dibujan como varias líneas. Dejé un diagrama de los pasos siguientes y dos pull requests en borrador con funciones auxiliares para cruces simples y agrupados, que se cerraron sin integrarse. Los mentores habían hecho sitio a un segundo estudiante en lo que se planteó como un proyecto para una persona, y trabajé junto a Gabriel Agostini, que abordaba el mismo problema desde la red.' },
          { en: 'The problem has since been solved properly. neatnet, developed by Martin Fleischmann\'s team at Charles University with partners in Copenhagen and at Oak Ridge, simplifies roundabouts, dual carriageways and similar geometry together while keeping the network continuous. In December 2025 momepy marked my function as superseded by it, and removed it in October 2026.',
            es: 'Desde entonces el problema se ha resuelto como es debido. neatnet, desarrollado por el equipo de Martin Fleischmann en la Universidad Carolina con socios en Copenhague y Oak Ridge, simplifica glorietas, calzadas dobles y geometrías parecidas a la vez, manteniendo la continuidad de la red. En diciembre de 2025 momepy marcó mi función como sustituida por neatnet, y la retiró en octubre de 2026.' },
        ] },
      ],
      source: { label: { en: 'Read the notebook', es: 'Ver el cuaderno' }, url: 'https://github.com/pysal/momepy/blob/a7ba4a2/docs/user_guide/preprocessing/roundabout_simplification.ipynb' },
    },
  },
  {
    slug: 'southbank-centre', order: 58, tier: 'grid', ratio: '1284 / 950', tint: '#eef2f3', year: '2019',
    title: { en: 'Southbank Centre: from team network to floor plan', es: 'Southbank Centre: de la red de equipos a la planta' },
    category: { en: 'Workplace strategy', es: 'Estrategia de espacios de trabajo' },
    // Source: Spacelab client deck "Southbank Centre: Discovery, analysis and strategy", Nov 2019 (figures are crops of its slides
    // 9, 22, 41, 47, 48, 49, 28, 60, 57), Greg's CONFIGURACION INTERNA draft (cover collage, slide 1) and the Gephi files
    // SBC_current / SBC_desired (Workspace 4 = current, 6 = desired). Staged in portfolio-material/southbank.
    // The yellow stairs in the cover photos are outdoor stairs on the Southbank site, the precedent for the design (Greg).
    // Whether any of it was built is unknown: leave it out.
    cover: {
      src: 'images/southbank/cover-collage.webp',
      alt: { en: 'Exploded axonometric of levels 3 and 4 of the Liner Building and level 5 of the Royal Festival Hall, with the proposed interventions in yellow, beside photos of the yellow outdoor stairs on the Southbank site', es: 'Axonometría despiezada de los niveles 3 y 4 del Liner Building y el nivel 5 del Royal Festival Hall, con las intervenciones propuestas en amarillo, junto a fotos de las escaleras exteriores amarillas del recinto del Southbank' },
    },
    figures: [
      { src: 'images/southbank/vga-current-axo.webp', ratio: '1150 / 1135',
        alt: { en: 'Visibility graph analysis of the office floors drawn as exploded plans: the Liner Building floors in greens and blues, level 5 of the Royal Festival Hall in dark blue, and the artists\' entrance between them in pale yellow', es: 'Análisis de grafos de visibilidad de las plantas de oficina dibujado como plantas despiezadas: las plantas del Liner Building en verdes y azules, el nivel 5 del Royal Festival Hall en azul oscuro y la entrada de artistas entre ambos en amarillo pálido' },
        caption: { en: 'Visibility graph analysis of the three office floors as they were. Pale is integrated, dark blue secluded.', es: 'Análisis de grafos de visibilidad de las tres plantas de oficina en su estado de entonces. Lo pálido está integrado; el azul oscuro, aislado.' } },
      { src: 'images/southbank/day-in-the-life.webp', ratio: '1260 / 956',
        alt: { en: 'Four timelines from 7 am to 11 pm, one per staff profile, with a dark line stepping between settings such as bench workpoint, meeting room, kitchenette and on site', es: 'Cuatro líneas de tiempo de 7 a 23 h, una por perfil, con una línea oscura que salta entre espacios como el puesto, la sala de reuniones, la cocina y el recinto' },
        caption: { en: 'Four typical days, drawn from the observations and interviews. The dark line is where each profile spends its time; settings in yellow are strongly programmed.', es: 'Cuatro días típicos, a partir de las observaciones y las entrevistas. La línea oscura es dónde pasa el tiempo cada perfil; los espacios en amarillo son muy programados.' } },
      [
        { compare: [
            { src: 'images/southbank/network-current.webp', label: { en: 'Now', es: 'Actual' },
              alt: { en: 'The current team network: fifteen circles coloured by division, with Finance and HR the largest, and Executive Office, Development and Production on the edge with few links', es: 'La red actual de equipos: quince círculos coloreados por división, con Finance y HR como los más grandes, y Executive Office, Development y Production en el borde con pocos enlaces' } },
            { src: 'images/southbank/network-desired.webp', label: { en: 'Wanted', es: 'Deseada' },
              alt: { en: 'The network the teams asked for, on the same layout: many more lines, most of them thick two-way links, with HR the largest circle and Arts Programming grown', es: 'La red que pidieron los equipos, con la misma disposición: muchas más líneas, la mayoría enlaces gruesos en ambos sentidos, con HR como el círculo más grande y Arts Programming más grande que antes' } },
          ],
          ratio: '2000 / 1461', alt: '',
          caption: { en: 'Drag to compare. The team network now and the one the teams asked for, redrawn on one layout from the Gephi files. Circle size is centrality; thick lines are two-way links; colours are divisions.', es: 'Desliza para comparar. La red actual de equipos y la que pidieron, redibujadas con una misma disposición a partir de los archivos de Gephi. El tamaño del círculo es la centralidad; las líneas gruesas, enlaces en ambos sentidos; los colores, divisiones.' } },
        { src: 'images/southbank/home-zones-network.webp', ratio: '920 / 660',
          alt: { en: 'The wanted team network in grey with six yellow outlined zones drawn around groups of teams, such as Finance, HR and Commercial in one, and Development with the Executive Office in another', es: 'La red deseada de equipos en gris con seis zonas amarillas contorneadas alrededor de grupos de equipos, como Finance, HR y Commercial en una, y Development con la Executive Office en otra' },
          caption: { en: 'Six home zones drawn over the wanted network. A dotted line inside a zone marks a team that needs some privacy.', es: 'Seis zonas base dibujadas sobre la red deseada. Una línea de puntos dentro de una zona marca un equipo que necesita cierta privacidad.' } },
      ],
      { compare: [
          { src: 'images/southbank/attractors.webp', label: { en: 'Strategy', es: 'Estrategia' },
            alt: { en: 'Axonometric of levels 3 and 4 of the Liner Building with grey attractors at both ends, workspace in the middle, red dashed routes between the ends and up a new stair, and magnet and eye symbols at the ends', es: 'Axonometría de los niveles 3 y 4 del Liner Building con atractores grises en ambos extremos, el espacio de trabajo en el centro, recorridos rojos discontinuos entre los extremos y por una escalera nueva, y símbolos de imán y ojo en los extremos' } },
          { src: 'images/southbank/blockplan-liner.webp', label: { en: 'Block plan', es: 'Plan de bloques' },
            alt: { en: 'The same floors as a block plan, with team areas coloured by division, home zones bracketed above, grey shared facilities at the ends and yellow alternative workpoints along the corridor', es: 'Las mismas plantas como plan de bloques, con las áreas de equipo coloreadas por división, las zonas base señaladas encima, servicios compartidos grises en los extremos y puestos alternativos amarillos a lo largo del pasillo' } },
        ],
        ratio: '1230 / 1090', alt: '',
        caption: { en: 'Drag to compare. Levels 4 and 3 of the Liner Building: the strategy, with shared facilities at the ends as attractors and a stair between the floors, and the block plan, with the home zones in place. Bottom right, the visibility analysis of the floors as they were.', es: 'Desliza para comparar. Los niveles 4 y 3 del Liner Building: la estrategia, con servicios compartidos en los extremos como atractores y una escalera entre las plantas, y el plan de bloques, con las zonas base en su sitio. Abajo a la derecha, el análisis de visibilidad de las plantas en su estado de entonces.' } },
      { src: 'images/southbank/space-plan.webp', ratio: '1860 / 720',
        alt: { en: 'Furniture plans of levels 4 and 3 of the Liner Building, with each team\'s desks bracketed and named, the social hub, library and meeting rooms at the ends, and the new stair on level 3', es: 'Plantas amuebladas de los niveles 4 y 3 del Liner Building, con los puestos de cada equipo señalados y nombrados, el espacio social, la biblioteca y las salas de reuniones en los extremos, y la escalera nueva en el nivel 3' },
        caption: { en: 'Strategic space plan of levels 4 and 3.', es: 'Plan estratégico de espacio de los niveles 4 y 3.' } },
      { src: 'images/southbank/arrival-journey.webp', ratio: '1060 / 940',
        alt: { en: 'Line axonometric of the Liner Building, the Royal Festival Hall and the Hayward Gallery with red dashed routes converging on the artists\' entrance, circled in red', es: 'Axonometría en línea del Liner Building, el Royal Festival Hall y la Hayward Gallery con recorridos rojos discontinuos que convergen en la entrada de artistas, marcada con un círculo rojo' },
        caption: { en: 'Routes into the offices. They all meet at the artists\' entrance.', es: 'Los recorridos hacia las oficinas. Todos se cruzan en la entrada de artistas.' } },
    ],
    pair: [
      { src: 'images/southbank/arrival-crossroads.webp', ratio: '1100 / 1090',
        alt: { en: 'Line axonometric of the Liner Building with a yellow folded landmark at the artists\' entrance, shown enlarged in a dashed frame', es: 'Axonometría en línea del Liner Building con un hito amarillo plegado en la entrada de artistas, ampliado en un recuadro discontinuo' },
        caption: { en: 'A landmark at the entrance, visible from the plaza.', es: 'Un hito en la entrada, visible desde la plaza.' } },
      { src: 'images/southbank/spine-axo.webp', ratio: '2048 / 1691',
        alt: { en: 'Axonometric of the Liner Building and level 5 of the Royal Festival Hall with a continuous yellow spine of furniture and storage running from the artists\' entrance along both workspaces', es: 'Axonometría del Liner Building y el nivel 5 del Royal Festival Hall con una espina continua amarilla de mobiliario y almacenaje que va desde la entrada de artistas a lo largo de los dos espacios de trabajo' },
        caption: { en: 'The yellow spine, from the entrance through both workspaces.', es: 'La espina amarilla, desde la entrada por los dos espacios de trabajo.' } },
    ],
    info: [
      [{ en: 'Client', es: 'Cliente' }, 'Southbank Centre'],
      [{ en: 'Practice', es: 'Estudio' }, { en: 'Spacelab (later SENSE)', es: 'Spacelab (después SENSE)' }],
      [{ en: 'Role', es: 'Rol' }, { en: 'Team network analysis (Gephi), spatial analysis (VGA), observation study, strategy', es: 'Análisis de la red de equipos (Gephi), análisis espacial (VGA), estudio de observación, estrategia' }],
      [{ en: 'Scope', es: 'Alcance' }, { en: 'Liner Building, levels 3 and 4; Royal Festival Hall, level 5', es: 'Liner Building, niveles 3 y 4; Royal Festival Hall, nivel 5' }],
      [{ en: 'Staff in scope', es: 'Personal incluido' }, '294'],
      [{ en: 'Space needed', es: 'Área necesaria' }, '1,414–1,555 m² (15,215–16,737 sq ft)'],
      [{ en: 'Space on site', es: 'Área disponible' }, '1,770 m² (19,045 sq ft)'],
      [{ en: 'Report', es: 'Informe' }, { en: 'November 2019', es: 'Noviembre de 2019' }],
    ],
    body: {
      standfirst: { en: 'The Southbank Centre\'s back-of-house teams worked on levels 3 and 4 of the Liner Building and level 5 of the Royal Festival Hall, with the artists\' entrance between them. I mapped who works with whom as a network, and that network became the floor plan: which teams share a zone, which sit side by side, and what goes at the ends of each floor.', es: 'Los equipos internos del Southbank Centre trabajaban en los niveles 3 y 4 del Liner Building y en el nivel 5 del Royal Festival Hall, con la entrada de artistas entre ambos. Dibujé como una red quién trabaja con quién, y esa red se convirtió en la planta: qué equipos comparten zona, cuáles se sientan juntos y qué va en los extremos de cada planta.' },
      sections: [
        { h: { en: 'Split by the building', es: 'Partidos por el edificio' }, p: [
          { en: 'I ran a visibility graph analysis of each floor, colouring every point by how well it connects to all the others. Level 5 of the Royal Festival Hall came out the most isolated, and staff there felt it. The most connected point of the whole system was the artists\' entrance, the crossroads between the two buildings, and nothing there made use of it.',
            es: 'Hice un análisis de grafos de visibilidad de cada planta, coloreando cada punto según lo bien que conecta con todos los demás. El nivel 5 del Royal Festival Hall salió como el más aislado, y el personal de allí lo notaba. El punto más conectado de todo el sistema era la entrada de artistas, el cruce entre los dos edificios, y nada allí lo aprovechaba.' },
        ] },
        { h: { en: 'Tied to the desk', es: 'Atados al puesto' }, p: [
          { en: 'An observation study counted desks and rooms through the day. On average 30% of desks were in use, and never more than 42%. Meeting rooms were busy 31% of the time, with 7.4 seats for an average meeting of 3.3 people. People still spent most of the day at a desk or in a meeting room, because there was nowhere else to go.',
            es: 'Un estudio de observación contó puestos y salas a lo largo del día. De media se usaba el 30 % de los puestos, y nunca más del 42 %. Las salas de reuniones estaban ocupadas el 31 % del tiempo, con 7,4 plazas para una reunión media de 3,3 personas. Aun así la gente pasaba casi todo el día en el puesto o en una sala de reuniones, porque no había otro sitio.' },
        ] },
        { h: { en: 'From network to home zones', es: 'De la red a las zonas base' }, p: [
          { en: 'Each department scored from 1 to 5 how much it worked with every other, and then how much it wanted to. I built both networks in Gephi from the scores of 4 and 5. The links between teams went from 64 to 113: Development and the Executive Office, cut off from the rest, asked for two-way links, and HR became more central still.',
            es: 'Cada departamento puntuó del 1 al 5 cuánto trabajaba con cada uno de los demás, y después cuánto quería hacerlo. Construí las dos redes en Gephi con las puntuaciones de 4 y 5. Los enlaces entre equipos pasaron de 64 a 113: Development y la Executive Office, aislados del resto, pidieron enlaces en ambos sentidos, y HR ganó todavía más centralidad.' },
          { en: 'The wanted network set the plan. Desks would no longer be assigned, so we drew six home zones straight onto it, and teams with strong two-way links share one. A zone gives a team its base and leaves the settings around it open to everyone. HR and the Executive Office keep some privacy inside theirs.',
            es: 'La red deseada marcó el plan. Los puestos dejarían de estar asignados, así que dibujamos seis zonas base directamente sobre ella, y los equipos con enlaces fuertes en ambos sentidos comparten una. Una zona da a cada equipo su base y deja abiertos a todos los puestos de alrededor. HR y la Executive Office mantienen cierta privacidad dentro de la suya.' },
        ] },
        { h: { en: 'Attractors at the ends', es: 'Atractores en los extremos' }, p: [
          { en: 'The Liner Building floors are long and narrow, with room for two teams side by side at most. Workspace moves to the middle, and the four ends, which have the best views, become shared: meeting rooms, a social hub, a quiet library. Walking to them takes people across the building, past alternative workpoints where a chance meeting can turn into work. A new open stair joins levels 3 and 4. The block plan then lays the six home zones along the two floors in the order the network asks for, and taking desks off the ends eases the sense of hierarchy that came with where people sat.',
            es: 'Las plantas del Liner Building son largas y estrechas, con sitio para dos equipos lado a lado como mucho. El trabajo pasa al centro, y los cuatro extremos, con las mejores vistas, pasan a ser compartidos: salas de reuniones, un espacio social, una biblioteca silenciosa. Ir hasta ellos lleva a la gente a cruzar el edificio, junto a puestos alternativos donde un encuentro casual puede convertirse en trabajo. Una escalera abierta nueva une los niveles 3 y 4. El plan de bloques reparte después las seis zonas base por las dos plantas en el orden que pide la red, y sacar las mesas de los extremos suaviza la sensación de jerarquía que venía de dónde se sentaba cada uno.' },
        ] },
        { h: { en: 'Tested desk by desk', es: 'Comprobado puesto a puesto' }, p: [
          { en: 'The space plan fits 158 desks and 143 alternative workpoints where 154 and 142 were needed. The brief needed 1,414–1,555 m² (15,215–16,737 sq ft) against 1,770 m² (19,045 sq ft) on site, and that margin is what made room for the stair and the shared ends.',
            es: 'El plan de espacio da cabida a 158 puestos y 143 puestos alternativos donde hacían falta 154 y 142. El programa necesitaba 1.414–1.555 m² (15.215–16.737 sq ft) frente a 1.770 m² (19.045 sq ft) disponibles, y ese margen es lo que dejó sitio a la escalera y a los extremos compartidos.' },
        ] },
        { h: { en: 'The entrance and the spine', es: 'La entrada y la espina' }, p: [
          { en: 'Artists, curators, auditors and new staff all came in through the artists\' entrance and walked to meetings past clutter and the toilets. We proposed a landmark there, visible from the plaza, and one continuous yellow spine from the entrance through both workspaces, holding storage, showcase material and places to stop. The yellow comes from the site: the outdoor stairs that move people around the Southbank.',
            es: 'Artistas, comisarios, auditores y personal nuevo entraban por la entrada de artistas y llegaban a las reuniones pasando por desorden y por los aseos. Propusimos allí un hito visible desde la plaza, y una espina amarilla continua desde la entrada por los dos espacios de trabajo, con almacenaje, material de exhibición y sitios donde parar. El amarillo viene del propio recinto: las escaleras exteriores que mueven a la gente por el Southbank.' },
        ] },
      ],
    },
  },
  {
    slug: 'asos-studios', order: 59, tier: 'grid', ratio: '1397 / 817', tint: '#f3f1ea', year: '2018–2019',
    title: { en: 'ASOS Studios: can the studios leave head office?', es: 'ASOS Studios: ¿pueden los estudios dejar la sede?' },
    category: { en: 'Workplace strategy', es: 'Estrategia de espacios de trabajo' },
    // Source: Spacelab board deck "Asos Studios", 8 Jan 2019, its Appendix 1 and 2, the studio network PDFs,
    // the team cluster diagrams and VR photos of 20 Dec 2018 (Drive: WEBSITE Greg / ASOS, plus photos Greg sent; staged in portfolio-material/asos).
    // Outcome after the board presentation is unknown: leave it out.
    cover: {
      src: 'images/asos/non-purple-axo.webp',
      alt: { en: 'Axonometric of the Non-Purple Building at King\'s Cross in red among its neighbours, with the studio programme stacked beside it floor by floor: loading, atrium, fluid studios and workspace on the ground floor, fluid studios, styling storage and workspace on the first, workspace and additional space on the second', es: 'Axonometría del Non-Purple Building en King\'s Cross, en rojo entre sus vecinos, con el programa de los estudios apilado al lado planta por planta: carga, atrio, estudios fluidos y zona de trabajo en planta baja; estudios fluidos, almacén de estilismo y zona de trabajo en la primera; zona de trabajo y espacio adicional en la segunda' },
    },
    figures: [
      null,
      { compare: [
          { src: 'images/asos/network-current.webp', label: { en: 'Teams', es: 'Equipos' },
            alt: { en: 'The current team network: yellow circles for Studios teams and green for teams outside, sized by headcount, with Quality Control, Model Studios and Shoot Operations at the centre', es: 'La red actual de equipos: círculos amarillos para los equipos de los Estudios y verdes para los de fuera, con tamaño según la plantilla, y Quality Control, Model Studios y Shoot Operations en el centro' } },
          { src: 'images/asos/network-current-product-flows.webp', label: { en: 'Product', es: 'Producto' },
            alt: { en: 'The same network in grey with coloured arrows for product moving between Buy The Look, Shoot Operations, Model Studios, the warehouse, the sample sale and retail teams', es: 'La misma red en gris con flechas de colores para el producto que circula entre Buy The Look, Shoot Operations, Model Studios, el almacén, la venta de muestras y los equipos de retail' } },
        ],
        ratio: '1800 / 1525', alt: '',
        caption: { en: 'Drag to compare. Who works with whom, from the staff survey, against how product moves over the same network. Circle size is team size; yellow teams belong to the Studios, green ones sit outside.', es: 'Desliza para comparar. Quién trabaja con quién, según la encuesta al personal, frente a cómo circula el producto sobre la misma red. El tamaño del círculo es el del equipo; los amarillos pertenecen a los Estudios, los verdes están fuera.' } },
      { compare: [
          { src: 'images/asos/team-clusters-flows.webp', label: { en: 'Flows', es: 'Flujos' },
            alt: { en: 'Studios teams grouped into grey clusters around a central Fluid Studio, with dashed coloured lines for styling garments, scheduled garments and models, and links out to the warehouse, sample management, retail teams and model agencies', es: 'Los equipos de los Estudios agrupados en manchas grises alrededor de un Fluid Studio central, con líneas discontinuas de colores para prendas de estilismo, prendas programadas y modelos, y enlaces hacia el almacén, la gestión de muestras, los equipos de retail y las agencias de modelos' } },
          { src: 'images/asos/home-zones.webp', label: { en: 'Home zones', es: 'Zonas base' },
            alt: { en: 'The same clusters as home zones, solid for teams that must stay together and dashed for loose boundaries, labelled with desk ratios of 1:1.2 and 1:1.4', es: 'Los mismos grupos como zonas base, continuas para los equipos que deben estar juntos y discontinuas para los límites flexibles, con ratios de puestos de 1:1,2 y 1:1,4' } },
        ],
        ratio: '2000 / 1570', alt: '',
        caption: { en: 'Drag to compare. The clusters with the flows between them: styling garments, scheduled garments, models and links outside the Studios. Then the same clusters as home zones, with a suggested headcount-to-desk ratio for each.', es: 'Desliza para comparar. Los grupos con los flujos entre ellos: prendas de estilismo, prendas programadas, modelos y enlaces fuera de los Estudios. Después, los mismos grupos como zonas base, con una ratio sugerida de personas por puesto en cada una.' } },
      { src: 'images/asos/detailed-connectivity.webp', ratio: '1012 / 1036',
        alt: { en: 'Diagram of the Studios brief: four entrances from outside on the left lead through the canteen, atrium, post room and goods in to workspaces, meeting rooms, the salon, the styling wardrobe and a large green block of fluid studios, each space coloured by team', es: 'Diagrama del programa de los Estudios: cuatro entradas desde el exterior a la izquierda llevan por la cafetería, el atrio, la sala de correo y la entrada de mercancías a las zonas de trabajo, salas de reuniones, el salón, el vestuario de estilismo y un gran bloque verde de estudios fluidos, cada espacio coloreado por equipo' },
        caption: { en: 'Detailed connectivity. Boxes are spaces drawn to area, coloured by the team that uses them; lines are the connections each one needs.', es: 'Conectividad detallada. Las cajas son espacios a escala de su área, coloreados por el equipo que los usa; las líneas, las conexiones que cada uno necesita.' } },
      { src: 'images/asos/network-ideal.webp', ratio: '1800 / 1525',
        alt: { en: 'The ideal team network, with Video & Studio as the largest circle at the centre and IT coloured as a Studios team', es: 'La red ideal de equipos, con Video & Studio como el círculo más grande en el centro e IT coloreado como equipo de los Estudios' },
        caption: { en: 'The ideal network.', es: 'La red ideal.' } },
      null,
    ],
    pair: [
      { src: 'images/asos/vr-setup.webp', ratio: '3 / 4',
        alt: { en: 'An empty room with a pegboard wall, a screen showing a white 3D corridor in Enscape, two tracking sensors on tripods and a VR headset on a stool', es: 'Una sala vacía con pared perforada, una pantalla con un pasillo 3D blanco en Enscape, dos sensores de seguimiento en trípodes y unas gafas de realidad virtual sobre un taburete' },
        caption: { en: 'Setting up.', es: 'Preparando la sala.' } },
      { src: 'images/asos/vr-session.webp', ratio: '3 / 4',
        alt: { en: 'A man in a VR headset holds a controller in front of the screen while a colleague explains and another takes notes', es: 'Un hombre con gafas de realidad virtual sostiene un mando frente a la pantalla mientras un compañero explica y otra toma notas' },
        caption: { en: 'In the model.', es: 'Dentro del modelo.' } },
      { src: 'images/asos/vr-second-room.webp', ratio: '3 / 4',
        alt: { en: 'Two people in VR headsets in a second room with concrete walls and hanging bulbs, with others watching a screen behind them', es: 'Dos personas con gafas de realidad virtual en una segunda sala de paredes de hormigón y bombillas colgantes, con otras mirando una pantalla detrás' },
        caption: { en: 'The second room.', es: 'La segunda sala.' } },
    ],
    info: [
      [{ en: 'Client', es: 'Cliente' }, 'ASOS Studios'],
      [{ en: 'Practice', es: 'Estudio' }, { en: 'Spacelab (later SENSE)', es: 'Spacelab (después SENSE)' }],
      [{ en: 'Role', es: 'Rol' }, { en: 'Network analysis, spatial strategy, area schedules, VR research', es: 'Análisis de redes, estrategia espacial, programas de áreas, investigación con realidad virtual' }],
      [{ en: 'Options tested', es: 'Opciones estudiadas' }, '5'],
      [{ en: 'Area to stay', es: 'Área si se quedan' }, '3,601 m² (38,760 sq ft)'],
      [{ en: 'Area to move', es: 'Área si se mudan' }, '4,913 m² (52,880 sq ft)'],
      [{ en: 'Tools', es: 'Herramientas' }, 'Gephi · QGIS · Enscape'],
      [{ en: 'Board presentation', es: 'Presentación al consejo' }, { en: '8 January 2019', es: '8 de enero de 2019' }],
    ],
    body: {
      standfirst: { en: 'ASOS shot its product photography and video in studios on the second floor of its head office, GLH. The question for the board was whether the Studios could move out, and if so, what a building made for them should look like: one that works for two movements at once, people and product.', es: 'ASOS hacía la fotografía y el vídeo de sus productos en estudios en la segunda planta de su sede, GLH. La pregunta para el consejo era si los Estudios podían irse de allí y, en ese caso, cómo debía ser un edificio hecho para ellos: uno que funcionara para dos movimientos a la vez, personas y producto.' },
      sections: [
        { h: { en: 'Five options', es: 'Cinco opciones' }, p: [
          { en: 'We tested five: move to the fourth floor of GLH, stay and refit the whole second floor, move to the Non-Purple Building at King\'s Cross with a minimal fit-out, do the same with room to grow, or take a Cat A shell somewhere else. Staying needed 3,601 m² (38,760 sq ft). Moving needed 4,913 m² (52,880 sq ft), because a new building would have to provide what GLH already did: a café, a loading bay, a multi-faith room, first aid and meeting rooms.',
            es: 'Estudiamos cinco: subir a la cuarta planta de GLH, quedarse y reformar toda la segunda, mudarse al Non-Purple Building en King\'s Cross con una adecuación mínima, lo mismo con espacio para crecer, o alquilar un local Cat A en otro sitio. Quedarse requería 3.601 m² (38.760 sq ft). Mudarse, 4.913 m² (52.880 sq ft), porque un edificio nuevo tendría que dar lo que GLH ya daba: cafetería, muelle de carga, sala multiconfesional, primeros auxilios y salas de reuniones.' },
          { en: 'Each schedule was built up from the rooms each team needed, then storage at 2%, plant and partitions at 3%, primary circulation at 15% and a 15% fit factor. The fourth floor had only 2,604 m² free and no goods lift, so product could not get there. Refitting the second floor gave enough area but not the right layout. Both Non-Purple options met the brief; the Cat A option stayed unknown without a building to test. The answer to the question was yes.',
            es: 'Cada programa se armó con las salas que necesitaba cada equipo, y después un 2 % de almacenaje, un 3 % de instalaciones y tabiques, un 15 % de circulación principal y un 15 % de factor de encaje. La cuarta planta solo tenía 2.604 m² libres y ningún montacargas, así que el producto no podía llegar. Reformar la segunda planta daba el área pero no la distribución. Las dos opciones del Non-Purple cumplían el encargo; la Cat A quedó sin respuesta, a falta de un edificio que probar. La respuesta a la pregunta fue sí.' },
          { en: 'Option 4 assumed the Non-Purple Building could grow taller along with the new buildings around it. The axonometric stacks the brief into it: loading and the atrium at street level, fluid studios on the ground and first floors, styling storage on the first, workspace on every floor, and the extra floor marked as additional space.',
            es: 'La opción 4 suponía que el Non-Purple Building podía crecer en altura junto con los edificios nuevos de alrededor. La axonometría apila el programa dentro: carga y atrio a nivel de calle, estudios fluidos en planta baja y primera, almacén de estilismo en la primera, zona de trabajo en todas las plantas, y la planta extra marcada como espacio adicional.' },
        ] },
        { h: { en: 'Who works with whom', es: 'Quién trabaja con quién' }, p: [
          { en: 'Before drawing any plan I needed to know how the Studios actually worked. A staff survey asked each team who they worked with, and I drew the answers as a network in Gephi: each team a circle sized by its headcount, each line a working relationship. The shoot teams, Quality Control and Model Studios form a dense core. IT, R&D and the teams outside the Studios hang off the edge.',
            es: 'Antes de dibujar ningún plano necesitaba saber cómo funcionaban de verdad los Estudios. Una encuesta preguntó a cada equipo con quién trabajaba, y dibujé las respuestas como una red en Gephi: cada equipo, un círculo del tamaño de su plantilla; cada línea, una relación de trabajo. Los equipos de rodaje, Quality Control y Model Studios forman un núcleo denso. IT, R&D y los equipos de fuera de los Estudios cuelgan del borde.' },
          { en: 'People were only one of the movements the building had to hold. Garments travel too, between Shoot Operations, Buy The Look, the warehouse, the sample sale and the retail teams, and they need their own way in, their own storage and a styling wardrobe close to the studios. I drew product over the same network to see where the two cross.',
            es: 'Las personas eran solo uno de los movimientos que el edificio tenía que acoger. Las prendas también viajan, entre Shoot Operations, Buy The Look, el almacén, la venta de muestras y los equipos de retail, y necesitan su propia entrada, su propio almacenaje y un vestuario de estilismo cerca de los estudios. Dibujé el producto sobre la misma red para ver dónde se cruzan los dos.' },
        ] },
        { h: { en: 'From network to zones', es: 'De la red a las zonas' }, p: [
          { en: 'This is where the social network turns into a spatial one. The teams the network shows working most closely are grouped into clusters, and the clusters become home zones: solid where teams must stay together, dashed where a group can be split to suit the building. The product and model flows stay on the drawing, because those are the trips the plan has to keep short.',
            es: 'Aquí es donde la red social se convierte en una espacial. Los equipos que la red muestra trabajando más de cerca se agrupan, y los grupos pasan a ser zonas base: continuas donde los equipos deben estar juntos, discontinuas donde un grupo se puede separar según el edificio. Los flujos de producto y de modelos siguen en el dibujo, porque son los recorridos que el plano tiene que mantener cortos.' },
          { en: 'The two movements interlock. Stylists, photographers and models move through the creative side; garments move through goods in, the holding bay and the wardrobe; and both meet in the fluid studios. I saw it as a dance between the two, and that was the idea behind the layout: a creative plan and a productive one, combined in the same building.',
            es: 'Los dos movimientos se entrelazan. Estilistas, fotógrafos y modelos se mueven por el lado creativo; las prendas, por la entrada de mercancías, la zona de espera y el vestuario; y ambos se encuentran en los estudios fluidos. Lo veía como un baile entre los dos, y esa fue la idea detrás de la distribución: un plano creativo y uno productivo, combinados en el mismo edificio.' },
          { en: 'The fluid studio sits in the middle, the deck\'s term for studios that combine stills and video and can merge into larger rooms. Every zone got a headcount-to-desk ratio, 1:1.2 or 1:1.4.',
            es: 'En el centro está el estudio fluido, el término de la presentación para estudios que combinan foto fija y vídeo y se pueden unir en salas más grandes. Cada zona recibió una ratio de personas por puesto, 1:1,2 o 1:1,4.' },
        ] },
        { h: { en: 'Zones into rooms', es: 'De zonas a salas' }, p: [
          { en: 'The connectivity diagram puts every space of the brief in one sequence. Four doors from outside, the canteen, the atrium, the post room and goods in, lead through the workspaces and meeting rooms to the salon, the styling wardrobe and the fluid studios at the deep end. It reads like a justified graph laid out as a plan. For the Non-Purple Building the deck tested three studio layouts: six clusters of four studios, three of eight, or five and a half of four.',
            es: 'El diagrama de conectividad pone todos los espacios del programa en una sola secuencia. Cuatro puertas desde el exterior, la cafetería, el atrio, la sala de correo y la entrada de mercancías, llevan por las zonas de trabajo y las salas de reuniones al salón, el vestuario de estilismo y los estudios fluidos al fondo. Se lee como un grafo justificado dispuesto como plano. Para el Non-Purple Building la presentación probó tres distribuciones de estudios: seis grupos de cuatro estudios, tres de ocho, o cinco y medio de cuatro.' },
        ] },
        { h: { en: 'The network they wanted', es: 'La red que querían' }, p: [
          { en: 'A second network showed the ideal way of working. Video & Studio moves to the centre, and IT is drawn as part of the Studios instead of a team outside.',
            es: 'Una segunda red mostraba la forma ideal de trabajar. Video & Studio pasa al centro, e IT se dibuja como parte de los Estudios en vez de como un equipo de fuera.' },
        ] },
        { h: { en: 'Testing in VR', es: 'Probar en realidad virtual' }, p: [
          { en: 'The brief included a test area and VR room next to the showroom and R&D. We ran VR sessions in two rooms with an Enscape model on an HTC Vive: one person walked through the model in the headset while the others watched the same view on a screen.',
            es: 'El programa incluía una zona de pruebas y una sala de realidad virtual junto a la sala de exposición y R&D. Hicimos sesiones de realidad virtual en dos salas con un modelo de Enscape en unas HTC Vive: una persona recorría el modelo con las gafas mientras los demás veían lo mismo en una pantalla.' },
        ] },
      ],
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
    // The Building Research Unit at SENSE: the occupancy measurement (the problem) and the research unit
    // built around it (the solution) on one page (Greg, Dec 2026). Absorbs the longlist BRU entry: old-site stub
    // text and the index sheet "BRU pipeline @ sense_"; the Wenlock Road desk-preference study (Dec 2019) can
    // support it as a section. Slug kept so the live link stays.
    slug: 'sense-occupancy', order: 80, tier: 'more', ratio: '1 / 1', tint: '#eeeff1', year: '2018–2021',
    title: { en: 'BRU: Building Research Unit', es: 'BRU: Building Research Unit' },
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
    slug: 'configuracion-espacial', order: 55, tier: 'more', ratio: '2400 / 1350', tint: '#f1f1ef', year: '2018',
    title: { en: 'Spatial configuration: the added value of architecture', es: 'La configuración espacial: el valor agregado de la arquitectura' },
    category: { en: 'Article', es: 'Artículo' },
    // Source: Config_espacial_GMP.pdf (Drive: Artículo IDEAS_2018), the Google Drawing "Diagrama Configuración" and co-presencia.jpg.
    // Published in Proyectos #20 "Espacio social", section Ideas, pp. 58–61, Departamento de Arquitectura, Uniandes. ISSN 0123-918X.
    cover: {
      src: 'images/configuracion-espacial/barbican-copresence.webp',
      alt: { en: 'Black and white photo at the Barbican, London: people sit on the curved brick edge of a pool, and their reflections and the towers above sit in the rain-rippled water', es: 'Foto en blanco y negro en el Barbican, Londres: gente sentada en el borde curvo de ladrillo de un estanque, con sus reflejos y las torres en el agua rizada por la lluvia' },
    },
    thumb: 'images/configuracion-espacial/thumb.webp',
    article: configuracionEspacial,
    info: [
      [{ en: 'Published in', es: 'Publicado en' }, { en: 'Proyectos #20, "Espacio social"', es: 'Proyectos #20, "Espacio social"' }],
      [{ en: 'Section', es: 'Sección' }, 'Ideas'],
      [{ en: 'Publisher', es: 'Editorial' }, { en: 'Department of Architecture, Universidad de los Andes', es: 'Departamento de Arquitectura, Universidad de los Andes' }],
      [{ en: 'Pages', es: 'Páginas' }, '58–61'],
      [{ en: 'Language', es: 'Idioma' }, { en: 'Spanish', es: 'Español' }],
      [{ en: 'Year', es: 'Año' }, '2018'],
      [{ en: 'Read it', es: 'Leerlo' }, [{ label: 'PDF', url: 'https://gregmaya.github.io/portfolio/files/configuracion-espacial-ideas20.pdf' }]],
    ],
    body: {
      standfirst: { en: 'A short essay for the architecture journal at Universidad de los Andes, written for architects and for people outside the profession: anthropologists, economists, geographers, politicians. It argues that what architecture adds is the way spaces relate to each other, and that this has social consequences. Most of the work on this site starts from that idea.', es: 'Un ensayo corto para la revista de arquitectura de la Universidad de los Andes, escrito para arquitectos y para gente de fuera de la profesión: antropólogos, economistas, geógrafos, políticos. Sostiene que lo que aporta la arquitectura es la manera en que los espacios se relacionan entre sí, y que eso tiene consecuencias sociales. Casi todo el trabajo de este sitio parte de esa idea.' },
      sections: [],
    },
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
// Whether a project has a page to link to: always on the dev server, never for a card-only project when published.
export const hasPage = (p: Project) => !p.cardOnly || !!import.meta.env?.DEV;
export const withPages = () => projects.filter(hasPage);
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
  { title: 'Paddington wayfinding competition ("Vibrant Paths", Stage 2)', period: 'June 2019', org: 'Competition team (to confirm)', candidate: 'more', source: 'Drive WEBSITE Greg', material: 'An entry Greg collaborated on; not a winner. Stage 2 PDF credits Maria Rugeles, Dino Zhao, Yaatzil Ceballos. Describe Greg\'s part before publishing' },
  { title: 'Bogotá early diagnosis', period: '2016–2017', org: 'Self-initiated', candidate: 'more', source: 'Old portfolio PDF + old site', material: 'Do not publish (decided 6 Dec 2026)' },
  // Competitions with others
  { title: 'Voto Nacional / Bronx masterplan, ideas competition: Greg led the data and spatial analysis for MOBO Architects', period: '2016', org: 'With MOBO Architects (always credit them)', candidate: 'grid', source: 'Drive WEBSITE Greg + old portfolio PDF', material: 'Lead with the analysis, not the renders: accessibility maps (pedestrian, vehicular, existing), visual integration (VGA), topological steps from the Bronx, isovists. Also 3 final boards and 14 renders for context. Not a winning entry (Greg collaborated on it, like Paddington). Team list to confirm' },
  // SENSE and Spacelab: sister companies under the same parent, The LAB. Projects were shared, and research begun at Spacelab
  // scaled up in Greg's team at SENSE (e.g. the BRU). Credit both; client decks from this period carry the Spacelab brand.
  { title: 'Legal & General Real Assets workspace review', period: 'Apr–Jun 2019', org: 'SENSE', candidate: 'more', source: 'Old site (commented out) + Drive WEBSITE Greg', material: 'Two complete decks, 8 site photos. Lower priority: Southbank and ASOS show the same method better. Decks name client staff: never publish those' },
  // Freelance
  { title: 'Tertiary road quality index, ~700 Colombian municipalities', period: '2021–', org: 'Harvard Business School (BGIE)', candidate: 'grid', source: 'CV profile', material: 'Satellite and index maps' },
  { title: 'People counting at the National Center for the Arts, ~1M visitors/year', period: '2021–', org: 'CNA Bogotá', candidate: 'grid', source: 'CV profile', material: 'Dashboards, photos' },
  { title: 'End Child Poverty spatial analysis', period: '2021–', org: 'End Child Poverty', candidate: 'grid', source: 'Old site (stub page)', material: 'Stub text only' },
  { title: 'PMST: citywide population interpolation for commuting plans', period: '2025–', org: 'EDIM / consultancies', candidate: 'more', source: 'CV profile', material: 'Maps' },
  { title: 'Tableau pipelines for 120+ post-sales managers', period: '2021–', org: 'Accenture (end client JLR)', candidate: 'more', source: 'CV profile', material: 'Likely confidential' },
  // Personal, open source, writing, talks
  { title: 'OpenMapping (Space Syntax open source)', period: 'To confirm', org: 'Open source', candidate: 'more', source: 'CV profile', material: 'GitHub repo' },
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
  'L&G: exact credit line. ASOS and Southbank use "Spacelab (later SENSE)" (Greg, Dec 2026); likely the same pattern',
  'Southbank: permission from Spacelab/SENSE and the Southbank Centre to show the deck drawings and renders',
  'Southbank: VGA software (Drive holds SBC_it2.isovist, which suggests Isovist App); add a Tools row once known',
  'Southbank: the Gephi files (used for the network figure) hold 46 current and 71 desired links at scores 4–5; the deck says 64 and 113, and its current network shows Executive Office with three links where the file has one',
  'Tate Modern: degree name. The dissertation cover says "MSc Built Environment, Spatial Design: Architecture and Cities"; Greg calls it MSc Space Syntax',
  'Voto Nacional: team list (entry, not a winner)',
  'Jilin: open the March 2017 alignment report (over 10 MB, not readable by the Drive connector) and export the land value per route map',
];
