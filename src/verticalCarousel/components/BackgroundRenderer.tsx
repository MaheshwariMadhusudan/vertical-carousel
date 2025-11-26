import React from 'react';
import {ImageBackground, StyleSheet, View} from 'react-native';
import Video from 'react-native-video';

import {BackgroundSource} from '../types';
import VideoManager from '../video/VideoManager';

type Props = {
  cardId: string;
  source: BackgroundSource;
  isActive: boolean;
  shouldRenderVideo: boolean;
};

const VIDEO_POSTER_PLACEHOLDER =
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=60';

const BackgroundRenderer = ({cardId, source, isActive, shouldRenderVideo}: Props) => {
  const slotId = useVideoSlot({
    cardId,
    enabled: source.type === 'video' && shouldRenderVideo,
  });
  const [isVideoReady, setVideoReady] = React.useState(false);

  React.useEffect(() => {
    setVideoReady(false);
  }, [cardId, source, slotId]);

  if (source.type === 'color') {
    return (
      <View
        pointerEvents="none"
        style={[styles.fill, {backgroundColor: source.value}]}
      />
    );
  }

  if (source.type === 'image') {
    return (
      <ImageBackground
        pointerEvents="none"
        source={{uri: source.uri}}
        style={styles.fill}
        resizeMode="cover"
      />
    );
  }

  const posterUri = (source.type === 'video' && source.poster) || VIDEO_POSTER_PLACEHOLDER;

  const renderPoster = () => (
    <ImageBackground
      pointerEvents="none"
      source={{uri: posterUri}}
      style={[styles.fill, styles.poster, isVideoReady ? styles.posterHidden : null]}
      resizeMode="cover"
      blurRadius={isVideoReady ? 0 : 4}
    />
  );

  if (slotId === null) {
    return renderPoster();
  }

  return (
    <>
      {renderPoster()}
      <Video
        key={`video-slot-${slotId}`}
        pointerEvents="none"
        source={{uri: source.uri}}
        style={[styles.fill, isVideoReady ? null : styles.hiddenVideo]}
        resizeMode="cover"
        muted
        repeat
        paused={!isActive}
        playInBackground={false}
        playWhenInactive={false}
        ignoreSilentSwitch="obey"
        poster={posterUri}
        posterResizeMode="cover"
        onReadyForDisplay={() => setVideoReady(true)}
      />
    </>
  );
};

const useVideoSlot = ({
  enabled,
  cardId,
}: {
  enabled: boolean;
  cardId: string;
}) => {
  const manager = React.useRef(VideoManager.shared).current;
  const [slotId, setSlotId] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (!enabled) {
      manager.release(cardId);
      setSlotId(null);
      return;
    }

    const acquiredSlot = manager.acquire(cardId);
    setSlotId(acquiredSlot);

    return () => {
      manager.release(cardId);
      setSlotId(null);
    };
  }, [cardId, enabled, manager]);

  return slotId;
};

const styles = StyleSheet.create({
  fill: StyleSheet.absoluteFillObject,
  poster: {
    backgroundColor: '#030303',
  },
  posterHidden: {
    opacity: 0,
  },
  hiddenVideo: {
    opacity: 0.01,
  },
});

export default BackgroundRenderer;
