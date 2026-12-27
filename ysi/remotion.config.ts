import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('png');
Config.setCodec('h264');
Config.setAudioCodec('aac');
Config.setCrf(16);
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer('angle'); // los personajes 3D usan WebGL
// En Windows Remotion descarga su propio Chrome; aquí se puede indicar otro.
if (process.env.YSI_CHROME) Config.setBrowserExecutable(process.env.YSI_CHROME);
