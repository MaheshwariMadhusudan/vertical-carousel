import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet} from 'react-native';

import VerticalCarouselScreen from './src/verticalCarousel/VerticalCarouselScreen';

function App(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <VerticalCarouselScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020202',
  },
});

export default App;
