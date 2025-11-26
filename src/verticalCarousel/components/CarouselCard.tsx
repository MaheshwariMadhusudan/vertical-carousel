import React from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View,
  Platform,
  Dimensions,
} from 'react-native';

import {CardTextAnimations, CarouselCardModel} from '../types';
import BackgroundRenderer from './BackgroundRenderer';

type Props = {
  card: CarouselCardModel;
  index: number;
  cardHeight: number;
  scrollY: Animated.Value;
  textAnimations: CardTextAnimations;
  isActive: boolean;
  shouldRenderVideo: boolean;
};

const AnimatedText = Animated.createAnimatedComponent(Text);
const {height: screenHeight} = Dimensions.get('window');

const CarouselCardComponent = ({
  card,
  index,
  cardHeight,
  scrollY,
  textAnimations,
  isActive,
  shouldRenderVideo,
}: Props) => {
  const inputRange = [
    (index - 1) * cardHeight,
    index * cardHeight,
    (index + 1) * cardHeight,
  ];

  const scale = scrollY.interpolate({
    inputRange,
    outputRange: Platform.select({
      ios: [0.92, 1, 0.92],
      android: [0.9, 1, 0.9],
      default: [0.92, 1, 0.92],
    }) as number[],
    extrapolate: 'clamp',
  });

  const translateY = scrollY.interpolate({
    inputRange,
    outputRange: [20, 0, -20],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          height: cardHeight,
          transform: [{scale}, {translateY}],
        },
      ]}>
      <View style={styles.shadow} />
      <View style={styles.card}>
        <BackgroundRenderer
          cardId={card.id}
          source={card.background}
          isActive={isActive}
          shouldRenderVideo={shouldRenderVideo}
        />
        <View style={styles.scrim} />
        <View style={styles.textBlock}>
          <AnimatedText
            style={[styles.label, animatedEntrance(textAnimations.kicker)]}>
            {card.label.toUpperCase()}
          </AnimatedText>
          <AnimatedText
            style={[styles.title, animatedEntrance(textAnimations.title)]}>
            {card.title}
          </AnimatedText>
          <AnimatedText
            style={[
              styles.description,
              animatedEntrance(textAnimations.description),
            ]}>
            {card.description}
          </AnimatedText>
        </View>
      </View>
    </Animated.View>
  );
};

const animatedEntrance = (value: Animated.Value) => ({
  opacity: value,
  transform: [
    {
      translateY: value.interpolate({
        inputRange: [0, 1],
        outputRange: [12, 0],
      }),
    },
  ],
});

const styles = StyleSheet.create({
  cardWrapper: {
    width: '100%',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  shadow: {
    position: 'absolute',
    top: 36,
    left: 40,
    right: 40,
    bottom: 36,
    backgroundColor: '#000',
    opacity: 0.25,
    borderRadius: 38,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowOffset: {width: 0, height: 32},
    shadowRadius: 42,
    elevation: 20,
  },
  card: {
    flex: 1,
    borderRadius: 34,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  textBlock: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 40,
    justifyContent: 'flex-end',
  },
  label: {
    fontSize: 14,
    letterSpacing: 2,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: screenHeight > 700 ? 48 : 40,
    lineHeight: screenHeight > 700 ? 52 : 46,
    color: '#fff',
    fontWeight: '700',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255,255,255,0.78)',
  },
});

const propsAreEqual = (prev: Props, next: Props) => {
  return (
    prev.card.id === next.card.id &&
    prev.isActive === next.isActive &&
    prev.shouldRenderVideo === next.shouldRenderVideo &&
    prev.cardHeight === next.cardHeight &&
    prev.textAnimations === next.textAnimations &&
    prev.scrollY === next.scrollY
  );
};

const CarouselCard = React.memo(CarouselCardComponent, propsAreEqual);

export default CarouselCard;
