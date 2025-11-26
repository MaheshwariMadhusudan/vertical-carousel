import {Animated} from 'react-native';

export type BackgroundSource =
  | {type: 'color'; value: string}
  | {type: 'image'; uri: string}
  | {type: 'video'; uri: string; poster?: string};

export type CTATheme = {
  surface: string;
  primaryBackground: string;
  primaryText: string;
  secondaryBackground: string;
  secondaryText: string;
  secondaryBorder: string;
};

export type CarouselCardModel = {
  id: string;
  label: string;
  title: string;
  description: string;
  background: BackgroundSource;
  ctas: {
    primary: string;
    secondary: string;
  };
  ctaTheme: CTATheme;
};

export type CardTextAnimations = {
  kicker: Animated.Value;
  title: Animated.Value;
  description: Animated.Value;
};
