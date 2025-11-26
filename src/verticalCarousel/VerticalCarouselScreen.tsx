import React from 'react';
import {
  Animated,
  InteractionManager,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  ViewToken,
} from 'react-native';

import {CARDS} from './data/cards';
import CarouselCard from './components/CarouselCard';
import {CardTextAnimations, CarouselCardModel, CTATheme} from './types';

const CTA_SECTION_HEIGHT = 170;

const VerticalCarouselScreen = () => {
  const {height} = useWindowDimensions();
  const scrollY = React.useRef(new Animated.Value(0)).current;
  const cardHeight = Math.max(height - CTA_SECTION_HEIGHT, height * 0.65);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeIndexRef = React.useRef(0);
  const [ctaTheme, setCtaTheme] = React.useState<CTATheme>(CARDS[0].ctaTheme);

  const animatedCardIds = React.useRef(new Set<string>()).current;
  const textAnimations = React.useMemo(() => {
    return CARDS.reduce<Record<string, CardTextAnimations>>((acc, card) => {
      acc[card.id] = {
        kicker: new Animated.Value(0),
        title: new Animated.Value(0),
        description: new Animated.Value(0),
      };
      return acc;
    }, {});
  }, []);

  const animateCard = React.useCallback(
    (cardId: string) => {
      if (animatedCardIds.has(cardId)) {
        return;
      }
      animatedCardIds.add(cardId);
      const refs = textAnimations[cardId];
      if (!refs) {
        return;
      }
      Animated.stagger(120, [
        Animated.timing(refs.kicker, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.timing(refs.title, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(refs.description, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
      ]).start();
    },
    [animatedCardIds, textAnimations],
  );

  React.useEffect(() => {
    animateCard(CARDS[0].id);
  }, [animateCard]);

  const viewabilityFrameRef = React.useRef<number | null>(null);
  const interactionHandleRef = React.useRef<{cancel?: () => void} | null>(null);

  React.useEffect(() => {
    return () => {
      if (viewabilityFrameRef.current != null) {
        cancelAnimationFrame(viewabilityFrameRef.current);
        viewabilityFrameRef.current = null;
      }
      interactionHandleRef.current?.cancel?.();
    };
  }, []);

  const processViewableItems = React.useCallback(
    (viewableItems: Array<ViewToken>) => {
      const sorted = viewableItems
        .filter(token => token.isViewable)
        .sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
      const next = sorted[0];
      if (!next?.item) {
        return;
      }
      const index = next.index ?? 0;
      if (index !== activeIndexRef.current) {
        activeIndexRef.current = index;
        setActiveIndex(index);
        setCtaTheme(CARDS[index].ctaTheme);
      }
      animateCard((next.item as CarouselCardModel).id);
    },
    [animateCard, setActiveIndex, setCtaTheme],
  );

  const onViewableItemsChanged = React.useCallback(
    ({viewableItems}: {viewableItems: Array<ViewToken>}) => {
      if (viewabilityFrameRef.current != null) {
        cancelAnimationFrame(viewabilityFrameRef.current);
      }
      const items = viewableItems;
      viewabilityFrameRef.current = requestAnimationFrame(() => {
        interactionHandleRef.current?.cancel?.();
        interactionHandleRef.current = InteractionManager.runAfterInteractions(
          () => processViewableItems(items),
        );
      });
    },
    [processViewableItems],
  );

  const viewabilityConfig = React.useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  const renderItem = React.useCallback(
    ({item, index}: {item: CarouselCardModel; index: number}) => {
      const isActive = index === activeIndex;
      const shouldRenderVideo = Math.abs(index - activeIndex) <= 1;
      return (
        <CarouselCard
          card={item}
          index={index}
          cardHeight={cardHeight}
          scrollY={scrollY}
          textAnimations={textAnimations[item.id]}
          isActive={isActive}
          shouldRenderVideo={shouldRenderVideo}
        />
      );
    },
    [activeIndex, cardHeight, scrollY, textAnimations],
  );

  const keyExtractor = React.useCallback((item: {id: string}) => item.id, []);

  const getItemLayout = React.useCallback(
    (_: unknown, index: number) => ({
      length: cardHeight,
      offset: cardHeight * index,
      index,
    }),
    [cardHeight],
  );

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={CARDS}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        bounces={false}
        pagingEnabled={false}
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={cardHeight}
        snapToAlignment="start"
        scrollEventThrottle={16}
        disableIntervalMomentum
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {y: scrollY}}}],
          {useNativeDriver: true},
        )}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        extraData={activeIndex}
        initialNumToRender={1}
        maxToRenderPerBatch={1}
        updateCellsBatchingPeriod={60}
        windowSize={2}
        removeClippedSubviews
        getItemLayout={getItemLayout}
        contentContainerStyle={{paddingBottom: CTA_SECTION_HEIGHT}}
        showsHorizontalScrollIndicator={false}
      />
      <CTASection
        theme={ctaTheme}
        ctas={CARDS[activeIndex].ctas}
        index={activeIndex}
        total={CARDS.length}
      />
    </View>
  );
};

type CTASectionProps = {
  theme: CTATheme;
  ctas: {
    primary: string;
    secondary: string;
  };
  index: number;
  total: number;
};

const CTASection = ({theme, ctas, index, total}: CTASectionProps) => {
  return (
    <View style={[styles.ctaContainer, {backgroundColor: theme.surface}]}>
      <View style={styles.ctaHeader}>
        <Text style={styles.ctaLabel}>Now Playing</Text>
        <Text style={styles.counter}>
          {String(index + 1).padStart(2, '0')} /{' '}
          {String(total).padStart(2, '0')}
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <Pressable
          android_ripple={{color: 'rgba(0,0,0,0.1)'}}
          style={[
            styles.primaryButton,
            {backgroundColor: theme.primaryBackground},
          ]}
          onPress={() => {}}>
          <Text style={[styles.primaryText, {color: theme.primaryText}]}>
            {ctas.primary}
          </Text>
        </Pressable>
        <Pressable
          android_ripple={{color: 'rgba(255,255,255,0.1)'}}
          style={[
            styles.secondaryButton,
            {
              backgroundColor: theme.secondaryBackground,
              borderColor: theme.secondaryBorder,
            },
          ]}
          onPress={() => {}}>
          <Text style={[styles.secondaryText, {color: theme.secondaryText}]}>
            {ctas.secondary}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020203',
  },
  ctaContainer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: {width: 0, height: 24},
    shadowRadius: 24,
    elevation: 16,
  },
  ctaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  ctaLabel: {
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 1.2,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  counter: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginRight: 12,
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  secondaryText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default VerticalCarouselScreen;
