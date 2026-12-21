/**
 * Asignación de grados, salas y turnos por docente.
 * Cada docente tiene un identificador único (`id`) usado en el parámetro `?t=<id>`.
 */
window.TEACHERS_DATA = [
  // =========================================================================
  // TURNO MAÑANA (19 docentes)
  // =========================================================================

  // Nivel Inicial
  {
    id: 'ana-rodriguez',
    name: 'Ana Rodriguez',
    grade: 'Sala 5',
    level: 'Nivel Inicial',
    shift: 'Turno Mañana',
    color: '#e07a5f',
    accentBg: '#fdf0ec',
  },
  {
    id: 'melina-giuliocesare',
    name: 'Melina Giuliocesare',
    grade: 'Sala 4',
    level: 'Nivel Inicial',
    shift: 'Turno Mañana',
    color: '#e07a5f',
    accentBg: '#fdf0ec',
  },

  // 1ero
  {
    id: 'roxana-leuful-manana',
    name: 'Roxana Leuful',
    grade: '1er Grado',
    shortGrade: '1ero',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#3d8b7d',
    accentBg: '#edf6f4',
  },
  {
    id: 'andrea-muniz',
    name: 'Andrea Muñiz',
    grade: '1er Grado',
    shortGrade: '1ero',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#3d8b7d',
    accentBg: '#edf6f4',
  },

  // 2do
  {
    id: 'veronica-aghen',
    name: 'Veronica Aghen',
    grade: '2do Grado',
    shortGrade: '2do',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#3b7dd8',
    accentBg: '#eef4fc',
  },
  {
    id: 'rosana-gomez',
    name: 'Rosana Gomez',
    grade: '2do Grado',
    shortGrade: '2do',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#3b7dd8',
    accentBg: '#eef4fc',
  },

  // 3ero
  {
    id: 'dulce-ruani',
    name: 'Dulce Ruani',
    grade: '3er Grado',
    shortGrade: '3ero',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#7c5cbf',
    accentBg: '#f3effb',
  },
  {
    id: 'mariela-castellan',
    name: 'Mariela Castellan',
    grade: '3er Grado',
    shortGrade: '3ero',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#7c5cbf',
    accentBg: '#f3effb',
  },

  // 4to
  {
    id: 'stella-martin',
    name: 'Stella Martin',
    grade: '4to Grado',
    shortGrade: '4to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#d97706',
    accentBg: '#fef6e8',
  },
  {
    id: 'patricia-arce',
    name: 'Patricia Arce',
    grade: '4to Grado',
    shortGrade: '4to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#d97706',
    accentBg: '#fef6e8',
  },

  // 5to
  {
    id: 'salome-conte',
    name: 'Salome Conte',
    grade: '5to Grado',
    shortGrade: '5to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#0d9488',
    accentBg: '#ebf9f7',
  },
  {
    id: 'gabriela-caporicci',
    name: 'Gabriela Caporicci',
    grade: '5to Grado',
    shortGrade: '5to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#0d9488',
    accentBg: '#ebf9f7',
  },
  {
    id: 'arroyo-silvina',
    name: 'Arroyo Silvina',
    grade: '5to Grado',
    shortGrade: '5to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#0d9488',
    accentBg: '#ebf9f7',
  },

  // 6to
  {
    id: 'erica-criado',
    name: 'Erica Criado',
    grade: '6to Grado',
    shortGrade: '6to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#db2777',
    accentBg: '#fdf0f6',
  },
  {
    id: 'valeria-burgos',
    name: 'Valeria Burgos',
    grade: '6to Grado',
    shortGrade: '6to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#db2777',
    accentBg: '#fdf0f6',
  },
  {
    id: 'analia-russo',
    name: 'Analia Russo',
    grade: '6to Grado',
    shortGrade: '6to',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#db2777',
    accentBg: '#fdf0f6',
  },

  // 7mo
  {
    id: 'claudia-vega',
    name: 'Claudia Vega',
    grade: '7mo Grado',
    shortGrade: '7mo',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#2563eb',
    accentBg: '#eef3fe',
  },
  {
    id: 'sandra-sheimberg',
    name: 'Sandra Sheimberg',
    grade: '7mo Grado',
    shortGrade: '7mo',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#2563eb',
    accentBg: '#eef3fe',
  },
  {
    id: 'reemplazante-7mo',
    name: 'Docente Reemplazante',
    displayLabel: '(Reemplazante)',
    grade: '7mo Grado',
    shortGrade: '7mo',
    level: 'Primaria',
    shift: 'Turno Mañana',
    color: '#2563eb',
    accentBg: '#eef3fe',
  },

  // =========================================================================
  // TURNO TARDE (15 QRs)
  // =========================================================================

  // Nivel Inicial
  {
    id: 'marisa-nosa',
    name: 'Marisa Nosa',
    grade: 'Sala 4',
    level: 'Nivel Inicial',
    shift: 'Turno Tarde',
    color: '#e07a5f',
    accentBg: '#fdf0ec',
  },
  {
    id: 'vanesa-barolin',
    name: 'Vanesa Barolin',
    grade: 'Sala 5',
    level: 'Nivel Inicial',
    shift: 'Turno Tarde',
    color: '#e07a5f',
    accentBg: '#fdf0ec',
  },

  // 1ero
  {
    id: 'wanda-jordi',
    name: 'Wanda Jordi',
    grade: '1er Grado',
    shortGrade: '1ero',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#3d8b7d',
    accentBg: '#edf6f4',
  },
  {
    id: 'daiana-jesse',
    name: 'Daiana Jesse',
    grade: '1er Grado',
    shortGrade: '1ero',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#3d8b7d',
    accentBg: '#edf6f4',
  },

  // 2do
  {
    id: 'julieta-harraca',
    name: 'Julieta Harraca',
    grade: '2do Grado',
    shortGrade: '2do',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#3b7dd8',
    accentBg: '#eef4fc',
  },
  {
    id: 'laura-caballero',
    name: 'Laura Caballero',
    grade: '2do Grado',
    shortGrade: '2do',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#3b7dd8',
    accentBg: '#eef4fc',
  },

  // 3ero
  {
    id: 'valeria-calistro',
    name: 'Valeria Calistro',
    grade: '3er Grado',
    shortGrade: '3ero',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#7c5cbf',
    accentBg: '#f3effb',
  },
  {
    id: 'yamila-almiron',
    name: 'Yamila Almirón',
    grade: '3er Grado',
    shortGrade: '3ero',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#7c5cbf',
    accentBg: '#f3effb',
  },

  // 4to
  {
    id: 'hevia-ulloa-stefania',
    name: 'Hevia Ulloa Stefania',
    grade: '4to Grado',
    shortGrade: '4to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#d97706',
    accentBg: '#fef6e8',
  },
  {
    id: 'roxana-leuful-tarde',
    name: 'Roxana Leuful',
    grade: '4to Grado',
    shortGrade: '4to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#d97706',
    accentBg: '#fef6e8',
  },

  // 5to
  {
    id: 'julia-cavalleri',
    name: 'Julia Cavalleri',
    grade: '5to Grado',
    shortGrade: '5to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#0d9488',
    accentBg: '#ebf9f7',
  },
  {
    id: 'reemplazante-5to-tarde',
    name: 'Docente Reemplazante',
    displayLabel: '(Reemplazante)',
    grade: '5to Grado',
    shortGrade: '5to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#0d9488',
    accentBg: '#ebf9f7',
  },

  // 6to
  {
    id: 'beatriz-mezzacane',
    name: 'Beatriz Mezzacane',
    grade: '6to Grado',
    shortGrade: '6to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#db2777',
    accentBg: '#fdf0f6',
  },
  {
    id: 'viviana-quintana',
    name: 'Viviana Quintana',
    grade: '6to Grado',
    shortGrade: '6to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#db2777',
    accentBg: '#fdf0f6',
  },
  {
    id: 'crystian-fanari',
    name: 'Crystian Fanari',
    grade: '6to Grado',
    shortGrade: '6to',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#db2777',
    accentBg: '#fdf0f6',
  },

  // 7mo
  {
    id: 'cristian-fanary',
    name: 'Cristian Fanary',
    grade: '7mo Grado',
    shortGrade: '7mo',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#2563eb',
    accentBg: '#eef3fe',
  },
  {
    id: 'natalia-meza',
    name: 'Natalia Meza',
    grade: '7mo Grado',
    shortGrade: '7mo',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#2563eb',
    accentBg: '#eef3fe',
  },
  {
    id: 'belkis-escobar',
    name: 'Belkis Escobar',
    grade: '7mo Grado',
    shortGrade: '7mo',
    level: 'Primaria',
    shift: 'Turno Tarde',
    color: '#2563eb',
    accentBg: '#eef3fe',
  },
];
