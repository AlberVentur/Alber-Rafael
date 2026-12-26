import {Composition} from 'remotion';
import {Muestra} from './Muestra';
export const Raiz = () => (
  <Composition id="Muestra" component={Muestra} durationInFrames={300} fps={30} width={1920} height={1080} />
);
