/**
 * Sorano mobile app — root.
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { AppProviders } from '@/components/providers/AppProviders';
import { VersionGate } from '@/features/app-version/VersionGate';
import { HydrationGate } from '@/features/auth/HydrationGate';
import { RootNavigator } from '@/navigation/RootNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <AppProviders>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <VersionGate>
        <HydrationGate>
          <RootNavigator />
        </HydrationGate>
      </VersionGate>
    </AppProviders>
  );
}

export default App;
