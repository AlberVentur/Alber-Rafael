import {crearEpisodio} from './Motor';
import {PARTE1} from './guion/parte1';
import {PARTE2} from './guion/parte2';
import {PARTE3} from './guion/parte3';
import tiempos from './tiempos.json';
export const E01 = crearEpisodio([...PARTE1, ...PARTE2, ...PARTE3], tiempos, 'voz.flac');
