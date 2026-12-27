import {crearEpisodio} from './Motor';
import {PA} from './e02/a';
import {PB} from './e02/b';
import {PC} from './e02/c';
import tiempos from './tiempos_e02.json';
/** «Todos se burlan de ti por ser el más lento… pero llevas 1.000 kg en cada pierna» */
export const E02 = crearEpisodio([...PA, ...PB, ...PC], tiempos, 'voz_e02.flac', 'musica_e02.flac');
