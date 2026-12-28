import {crearEpisodio} from './Motor';
import {PA} from './e04/a';
import {PB} from './e04/b';
import {PC} from './e04/c';
import tiempos from './tiempos_e04.json';
/** «¿Y si adoptaras un PERRITO abandonado sin saber que era el último DRAGÓN del mundo?» Dura 15 minutos. */
export const TOTAL04 = 27000;
export const E04 = crearEpisodio([...PA, ...PB, ...PC], tiempos, 'voz_e04.flac', 'musica_e04.flac', 898);
