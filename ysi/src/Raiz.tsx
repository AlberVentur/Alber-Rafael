import {Composition} from 'remotion';
import {E01} from './Episodio';
import {E02} from './Episodio02';
import {E03} from './Episodio03';
import {FichaChispa} from './e04/FichaChispa';
import {E04, TOTAL04} from './Episodio04';
import {Miniatura02} from './e02/Miniatura';
import {Miniatura04} from './e04/Miniatura';
import {Miniatura03} from './e03/Miniatura';
import {FPS, TOTAL} from './Motor';
import {Ficha} from './Ficha';
import {CortoMochila} from './CortoMochila';
import {Elenco} from './tresd/Elenco';
export const Raiz = () => (
  <>
    <Composition id="Episodio" component={E01.Episodio} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Revision" component={E01.Revision} durationInFrames={E01.PLANOS.length * 2} fps={30} width={1920} height={1080} />
    <Composition id="CortoMochila" component={CortoMochila} durationInFrames={300} fps={30} width={1920} height={1080} />
    <Composition id="Episodio02" component={E02.Episodio} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Sonido02" component={E02.Sonido} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Revision02" component={E02.Revision} durationInFrames={E02.PLANOS.length * 2} fps={30} width={1920} height={1080} />
    <Composition id="Miniatura02" component={Miniatura02} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Episodio03" component={E03.Episodio} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Sonido03" component={E03.Sonido} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Revision03" component={E03.Revision} durationInFrames={E03.PLANOS.length * 2} fps={30} width={1920} height={1080} />
    <Composition id="Miniatura04" component={Miniatura04} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Miniatura03" component={Miniatura03} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Episodio04" component={E04.Episodio} durationInFrames={TOTAL04} fps={FPS} width={1920} height={1080} />
    <Composition id="Sonido04" component={E04.Sonido} durationInFrames={TOTAL04} fps={FPS} width={1920} height={1080} />
    <Composition id="Revision04" component={E04.Revision} durationInFrames={E04.PLANOS.length * 2} fps={30} width={1920} height={1080} />
    <Composition id="FichaChispa" component={FichaChispa} durationInFrames={4} fps={30} width={1920} height={1080} />
    <Composition id="Elenco" component={Elenco} durationInFrames={8} fps={30} width={1920} height={1080} />
    <Composition id="Ficha" component={Ficha} durationInFrames={3} fps={30} width={1920} height={1080} />
  </>
);
