/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

import { registerBackgroundNotificationHandler } from './src/services/notificationService';

registerBackgroundNotificationHandler();

AppRegistry.registerComponent(appName, () => App);
