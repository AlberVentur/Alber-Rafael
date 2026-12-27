import {Composition} from 'remotion';
import {Episodio, FPS, PLANOS, Revision, TOTAL} from './Episodio';
import {Ficha} from './Ficha';
import {CortoMochila} from './CortoMochila';
export const Raiz = () => (
  <>
    <Composition id="Episodio" component={Episodio} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Revision" component={Revision} durationInFrames={PLANOS.length * 2} fps={30} width={1920} height={1080} />
    <Composition id="CortoMochila" component={CortoMochila} durationInFrames={300} fps={30} width={1920} height={1080} />
    <Composition id="Ficha" component={Ficha} durationInFrames={3} fps={30} width={1920} height={1080} />
  </>
);
