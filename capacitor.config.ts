import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wesuki.app',
  appName: 'WESUKI',
  webDir: 'dist',
  android: {
    backgroundColor: '#2E3133',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
  },
};

export default config;
