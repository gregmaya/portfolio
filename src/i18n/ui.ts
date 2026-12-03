import type { Lang } from '../data/projects';

export const ui = {
  en: {
    about: 'About', cv: 'CV', menu: 'menu', other: 'ES', otherLabel: 'Leer en español',
    intro: 'Spatial planner working on how people move through buildings and cities, with data behind every decision.',
    draft: 'Draft line · project order, titles and images are placeholders',
    more: 'More work', moreSub: 'Teaching, tools, publications and earlier projects',
    info: 'Info', project: 'Project', next: 'Next project',
    cvTitle: 'Which CV?', professional: 'Professional', academic: 'Academic',
    professionalSub: 'Projects, clients and results', academicSub: 'Teaching, research and publications',
    soon: 'coming soon', greyNote: 'Versions in grey are coming soon', close: 'Close',
    tagline: 'Spatial planning and data',
    bio1: 'Short bio placeholder, three to four sentences in the first person.',
    bio2: 'Second paragraph placeholder: where you have worked, the kind of clients, and what you are looking for now.',
    fullCv: 'CV',
  },
  es: {
    about: 'Sobre mí', cv: 'CV', menu: 'menú', other: 'EN', otherLabel: 'Read in English',
    intro: 'Planificador espacial que trabaja en cómo se mueven las personas por edificios y ciudades, con datos detrás de cada decisión.',
    draft: 'Texto provisional · el orden, los títulos y las imágenes son de muestra',
    more: 'Más proyectos', moreSub: 'Docencia, herramientas, publicaciones y proyectos anteriores',
    info: 'Ficha', project: 'Proyecto', next: 'Siguiente proyecto',
    cvTitle: '¿Qué CV?', professional: 'Profesional', academic: 'Académico',
    professionalSub: 'Proyectos, clientes y resultados', academicSub: 'Docencia, investigación y publicaciones',
    soon: 'próximamente', greyNote: 'Las versiones en gris llegarán pronto', close: 'Cerrar',
    tagline: 'Planificación espacial y datos',
    bio1: 'Biografía breve de muestra, tres o cuatro frases en primera persona.',
    bio2: 'Segundo párrafo de muestra: dónde has trabajado, con qué clientes y qué buscas ahora.',
    fullCv: 'CV',
  },
} satisfies Record<Lang, Record<string, string>>;

export const t = (lang: Lang) => ui[lang];
