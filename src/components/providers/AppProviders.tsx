import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { queryClient } from '@/lib/query-client';
import { AppConfigProvider } from './AppConfigProvider';

export const AppProviders = ({ children }: { children: React.ReactNode }) => (
  <SafeAreaProvider>
    <QueryClientProvider client={queryClient}>
      <AppConfigProvider>{children}</AppConfigProvider>
    </QueryClientProvider>
  </SafeAreaProvider>
);
