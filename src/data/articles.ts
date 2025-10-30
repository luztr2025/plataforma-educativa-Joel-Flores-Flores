export interface Article {
  id: number;
  title: string;
  summary: string;
  category: string;
  pdfUrl: string;
}

export const articles: Article[] = [
  {
    id: 1,
    title: 'Guía de HTML5 y Semántica',
    summary: 'Aprende las nuevas etiquetas y estructura de una página web moderna.',
    category: 'HTML & Semántica',
    pdfUrl: 'https://example.com/guia-html5.pdf'
  },
  {
    id: 2,
    title: 'Introducción a CSS3 y Flexbox',
    summary: 'Resumen práctico de Flexbox, Grid y estilos modernos.',
    category: 'CSS & Diseño',
    pdfUrl: 'https://example.com/guia-css3.pdf'
  },
  // añade más artículos según requieras…
];
