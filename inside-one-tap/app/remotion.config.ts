import {Config} from '@remotion/cli/config';

// Chrome/Chromium used for rendering. Set REMOTION_BROWSER to your browser binary,
// or leave it unset and Remotion downloads its own headless shell.
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
// swiftshader/angle is what this project renders with on a headless box.
Config.setChromiumOpenGlRenderer((process.env.REMOTION_GL as 'swangle' | 'swiftshader') || 'swangle');
Config.setConcurrency(1);
Config.setCrf(20);
