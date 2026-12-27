import {crearEpisodio} from './Motor';
import {PA} from './e03/a';
import {PB} from './e03/b';
import {PC} from './e03/c';
import tiempos from './tiempos_e03.json';
/** «¿Y si tu PAPÁ te entrenara en SECRETO durante 10 AÑOS sin que lo supieras?» */
export const E03 = crearEpisodio([...PA, ...PB, ...PC], tiempos, 'voz_e03.flac', 'musica_e03.flac');
