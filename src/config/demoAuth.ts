/**
 * Demo authentication is allowed in local development and explicitly enabled
 * EAS preview builds. An explicit production environment always takes priority.
 */
export function canUseDemoAuth(
  isDevelopmentBuild = typeof __DEV__ !== 'undefined' && __DEV__,
  appEnvironment = process.env.EXPO_PUBLIC_APP_ENV,
  enableDemoAuth = process.env.EXPO_PUBLIC_ENABLE_DEMO_AUTH,
): boolean {
  if (appEnvironment === 'production') return false;
  return isDevelopmentBuild || enableDemoAuth === 'true';
}
