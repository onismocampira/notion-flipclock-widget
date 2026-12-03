import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {WhiteMinimalScene} from './WhiteMinimalScene';

// 25 fps like the source edits (24/25 reads more "film" than 30).
const Root: React.FC = () => (
  <Composition
    id="WhiteMinimal"
    component={WhiteMinimalScene}
    durationInFrames={150}
    fps={25}
    width={1080}
    height={1920}
  />
);

registerRoot(Root);
