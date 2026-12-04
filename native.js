if (window.Capacitor?.isNativePlatform()) {
  const { registerPlugin } = await import('./vendor/capacitor-core.js');
  const App = registerPlugin('App');
  window.orbitExitApp = () => App.exitApp();
  document.querySelector('#exitGame').hidden = false;
  await App.addListener('backButton', () => window.orbitHandleBack?.());
  await App.addListener('appStateChange', ({ isActive }) => window.orbitSetAppActive?.(isActive));
}
