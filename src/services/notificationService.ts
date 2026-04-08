import { getApp } from '@react-native-firebase/app';
import {
  AuthorizationStatus,
  getInitialNotification,
  getMessaging,
  getToken,
  isDeviceRegisteredForRemoteMessages,
  onMessage,
  onNotificationOpenedApp,
  onTokenRefresh,
  registerDeviceForRemoteMessages,
  requestPermission,
  setBackgroundMessageHandler,
  type FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import notifee, {
  AndroidImportance,
  AndroidVisibility,
} from '@notifee/react-native';
import { Alert, PermissionsAndroid, Platform } from 'react-native';

const app = getApp();
const messaging = getMessaging(app);
const AUTH_NOTIFICATION_CHANNEL_ID = 'auth-notifications';

let storedFcmToken: string | null = null;
let permissionRequestPromise: Promise<boolean> | null = null;
let tokenRequestPromise: Promise<string | null> | null = null;
let cachedPermissionResult: boolean | null = null;
let notificationChannelPromise: Promise<string> | null = null;

const isAndroid13OrAbove =
  Platform.OS === 'android' && Number(Platform.Version) >= 33;

const getNotificationTitle = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => remoteMessage.notification?.title ?? 'Notification';

const getNotificationBody = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => remoteMessage.notification?.body ?? 'You received a new notification.';

const stringifyRemoteMessage = (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  try {
    return JSON.stringify(remoteMessage);
  } catch {
    return '[Unserializable remote message]';
  }
};

export const maskFcmToken = (token: string | null) => {
  if (!token || token.length < 12) {
    return token;
  }

  return `${token.slice(0, 8)}...${token.slice(-4)}`;
};

const setStoredFcmToken = (token: string | null) => {
  storedFcmToken = token?.trim() || null;

  if (storedFcmToken) {
    console.log(
      '[FCM] FCM token stored successfully:',
      maskFcmToken(storedFcmToken),
    );
  } else {
    console.warn('[FCM] Device token is empty or unavailable.');
  }

  return storedFcmToken;
};

const ensureNotificationChannel = async () => {
  if (Platform.OS !== 'android') {
    return AUTH_NOTIFICATION_CHANNEL_ID;
  }

  if (notificationChannelPromise) {
    return notificationChannelPromise;
  }

  notificationChannelPromise = notifee
    .createChannel({
      id: AUTH_NOTIFICATION_CHANNEL_ID,
      name: 'Authentication Notifications',
      description: 'Shows login and logout notifications.',
      importance: AndroidImportance.HIGH,
      sound: 'default',
      visibility: AndroidVisibility.PUBLIC,
    })
    .then(channelId => {
      console.log('[FCM] Android notification channel ready:', channelId);
      return channelId;
    })
    .catch(error => {
      notificationChannelPromise = null;
      console.error('[FCM] Failed to create Android notification channel:', error);
      throw error;
    });

  return notificationChannelPromise;
};

const displayForegroundSystemNotification = async (
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) => {
  const title = getNotificationTitle(remoteMessage);
  const body = getNotificationBody(remoteMessage);

  try {
    const channelId = await ensureNotificationChannel();

    await notifee.displayNotification({
      title,
      body,
      data: remoteMessage.data,
      android: {
        channelId,
        smallIcon: 'ic_launcher',
        pressAction: {
          id: 'default',
        },
        importance: AndroidImportance.HIGH,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'default',
      },
      ios: {
        sound: 'default',
        foregroundPresentationOptions: {
          badge: true,
          sound: true,
          banner: true,
          list: true,
        },
      },
    });

    console.log(
      '[FCM] Displayed a real system notification for the foreground message.',
    );
  } catch (error) {
    console.error(
      '[FCM] Failed to display a foreground system notification:',
      error,
    );

    Alert.alert(title, body);
  }
};

const ensureDeviceRegistered = async () => {
  if (Platform.OS !== 'ios') {
    return;
  }

  try {
    if (isDeviceRegisteredForRemoteMessages(messaging)) {
      console.log('[FCM] Device is already registered for remote messages.');
      return;
    }

    await registerDeviceForRemoteMessages(messaging);
    console.log('[FCM] Device registered for remote messages.');
  } catch (error) {
    console.error(
      '[FCM] Failed to register device for remote messages:',
      error,
    );
    throw error;
  }
};

export const getStoredFcmToken = () => storedFcmToken;

export const requestNotificationPermission = async () => {
  if (cachedPermissionResult !== null) {
    return cachedPermissionResult;
  }

  if (permissionRequestPromise) {
    return permissionRequestPromise;
  }

  permissionRequestPromise = (async () => {
    try {
      if (Platform.OS === 'android' && isAndroid13OrAbove) {
        const status = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        const granted = status === PermissionsAndroid.RESULTS.GRANTED;

        console.log('[FCM] Android notification permission status:', status);

        if (!granted) {
          console.warn(
            '[FCM] Android notification permission denied. Notifications may not appear.',
          );
        }

        cachedPermissionResult = granted;
        return granted;
      }

      await ensureDeviceRegistered();

      const authStatus = await requestPermission(messaging);
      const granted =
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL;

      console.log('[FCM] Firebase messaging permission status:', authStatus);

      if (!granted) {
        console.warn(
          '[FCM] Notification permission denied or not fully granted.',
        );
      }

      cachedPermissionResult = granted;
      return granted;
    } catch (error) {
      console.error('[FCM] Failed to request notification permission:', error);
      cachedPermissionResult = false;
      return false;
    } finally {
      permissionRequestPromise = null;
    }
  })();

  return permissionRequestPromise;
};

export const fetchFcmToken = async () => {
  if (storedFcmToken) {
    return storedFcmToken;
  }

  if (tokenRequestPromise) {
    return tokenRequestPromise;
  }

  tokenRequestPromise = (async () => {
    try {
      await ensureDeviceRegistered();

      const token = await getToken(messaging);

      if (!token?.trim()) {
        console.warn('[FCM] Firebase did not return a valid FCM token.');
        return setStoredFcmToken(null);
      }

      console.log('[FCM] FCM token fetched successfully:', maskFcmToken(token));
      return setStoredFcmToken(token);
    } catch (error) {
      console.error('[FCM] Failed to fetch FCM token:', error);
      return setStoredFcmToken(null);
    } finally {
      tokenRequestPromise = null;
    }
  })();

  return tokenRequestPromise;
};

export const ensureFcmToken = async () => {
  if (storedFcmToken) {
    return storedFcmToken;
  }

  const permissionGranted = await requestNotificationPermission();

  if (!permissionGranted) {
    console.warn(
      '[FCM] Skipping FCM token fetch because notification permission was not granted.',
    );
    return setStoredFcmToken(null);
  }

  return fetchFcmToken();
};

export const registerForegroundNotificationListener = () => {
  return onMessage(messaging, async remoteMessage => {
    console.log(
      '[FCM] Foreground notification received:',
      stringifyRemoteMessage(remoteMessage),
    );

    await displayForegroundSystemNotification(remoteMessage);
  });
};

export const registerNotificationOpenHandlers = async () => {
  const unsubscribeOpenedApp = onNotificationOpenedApp(
    messaging,
    remoteMessage => {
      console.log(
        '[FCM] App opened from background notification:',
        stringifyRemoteMessage(remoteMessage),
      );
    },
  );

  try {
    const initialNotification = await getInitialNotification(messaging);

    if (initialNotification) {
      console.log(
        '[FCM] App opened from quit-state notification:',
        stringifyRemoteMessage(initialNotification),
      );
    } else {
      console.log('[FCM] App was not opened from a quit-state notification.');
    }
  } catch (error) {
    console.error('[FCM] Failed to read initial notification:', error);
  }

  return unsubscribeOpenedApp;
};

export const registerBackgroundNotificationHandler = () => {
  setBackgroundMessageHandler(messaging, async remoteMessage => {
    console.log(
      '[FCM] Background notification received:',
      stringifyRemoteMessage(remoteMessage),
    );
  });
};

type InitializeNotificationsOptions = {
  onToken?: (token: string | null) => void;
};

export const initializeNotifications = async (
  options: InitializeNotificationsOptions = {},
) => {
  const { onToken } = options;

  console.log('[FCM] Initializing Firebase Cloud Messaging service.');

  const permissionGranted = await requestNotificationPermission();

  if (!permissionGranted) {
    console.warn(
      '[FCM] Notification permission was denied. FCM token will remain unavailable.',
    );
  }

  try {
    await ensureNotificationChannel();
  } catch (error) {
    console.error(
      '[FCM] Notification channel setup failed. Foreground system notifications may not appear correctly:',
      error,
    );
  }

  const token = permissionGranted
    ? await fetchFcmToken()
    : setStoredFcmToken(null);

  if (onToken) {
    onToken(token);
  }

  const unsubscribeForeground = registerForegroundNotificationListener();
  const unsubscribeOpenedApp = await registerNotificationOpenHandlers();
  const unsubscribeTokenRefresh = onTokenRefresh(messaging, refreshedToken => {
    console.log(
      '[FCM] FCM token refreshed:',
      maskFcmToken(refreshedToken),
    );

    const nextToken = setStoredFcmToken(refreshedToken);

    if (onToken) {
      onToken(nextToken);
    }
  });

  return {
    token,
    cleanup: () => {
      unsubscribeForeground();
      unsubscribeOpenedApp();
      unsubscribeTokenRefresh();
    },
  };
};
