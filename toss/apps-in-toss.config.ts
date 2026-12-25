import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'donggap',
  brand: { primaryColor: '#ff5a4e' },
  permissions: [],
  navigationBar: { withBackButton: true, withHomeButton: false, withTitle: true, theme: 'light' },
  webView: { bounces: false, allowsBackForwardNavigationGestures: false },
  webBundleDir: 'dist',
});
