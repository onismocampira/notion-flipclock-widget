import React from 'react';
import {Composition} from 'remotion';
import {FPS, H, W} from './theme';
import {PlaybookBook} from './scenes/PlaybookBook';
import {DiamondSteps} from './scenes/DiamondSteps';
import {MagnifierReveal} from './scenes/MagnifierReveal';
import {CardCarousel} from './scenes/CardCarousel';

// One composition per edit, each 1920x1080 at 30 fps (the source panels are 16:9 at 30 fps).
export const Root: React.FC = () => (
  <>
    <Composition id="Edit1-PlaybookBook" component={PlaybookBook} durationInFrames={240} fps={FPS} width={W} height={H} />
    <Composition id="Edit2-DiamondSteps" component={DiamondSteps} durationInFrames={120} fps={FPS} width={W} height={H} />
    <Composition id="Edit3-MagnifierReveal" component={MagnifierReveal} durationInFrames={150} fps={FPS} width={W} height={H} />
    <Composition id="Edit4-CardCarousel" component={CardCarousel} durationInFrames={120} fps={FPS} width={W} height={H} />
  </>
);
