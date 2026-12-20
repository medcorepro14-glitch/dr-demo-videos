import React from 'react';
import { Composition } from 'remotion';
import { DrDemoVideo } from './DrDemoVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DrDemoVideo"
      component={DrDemoVideo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
