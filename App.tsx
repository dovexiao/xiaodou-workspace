/**
 * @format
 */

import 'react-native-gesture-handler';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@contexts/ThemeContext';
import { NavigationProvider } from '@contexts/NavigationContext';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NavigationProvider />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
