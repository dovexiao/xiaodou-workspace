/**
 * @format
 */

import 'react-native-gesture-handler';
import React from 'react';
import { ThemeProvider } from '@contexts/ThemeContext';
import { NavigationProvider } from '@contexts/NavigationContext';

function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <NavigationProvider />
    </ThemeProvider>
  );
}

export default App;
