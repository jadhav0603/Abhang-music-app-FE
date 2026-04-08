import { buildApiUrl } from './apiConfig';

export type AuthNotificationType = 'login' | 'logout';

type SendNotificationParams = {
  token: string | null;
  type: AuthNotificationType;
};

type SendNotificationResponse = {
  success: boolean;
  message?: string;
  error?: string;
  skipped?: boolean;
};

const SEND_NOTIFICATION_ENDPOINT = buildApiUrl('/send-notification');

const parseResponseBody = async (response: Response) => {
  const text = await response.text();

  if (!text.trim()) {
    return null;
  }

  try {
    return JSON.parse(text) as SendNotificationResponse;
  } catch {
    return {
      success: response.ok,
      message: text,
    } as SendNotificationResponse;
  }
};

export const sendAuthNotification = async ({
  token,
  type,
}: SendNotificationParams): Promise<SendNotificationResponse> => {
  const normalizedToken = token?.trim() || '';

  if (!normalizedToken) {
    console.warn(
      `[API] Skipping ${type} notification because the FCM token is missing.`,
    );

    return {
      success: false,
      skipped: true,
      error: 'FCM token is missing.',
    };
  }

  console.log(`[API] Sending ${type} notification to backend.`);

  try {
    const response = await fetch(SEND_NOTIFICATION_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: normalizedToken,
        type,
      }),
    });

    const responseBody = await parseResponseBody(response);

    if (!response.ok) {
      const errorMessage =
        responseBody?.error ||
        responseBody?.message ||
        `Notification API failed with HTTP ${response.status}.`;

      throw new Error(errorMessage);
    }

    console.log(
      `[API] ${type} notification sent successfully:`,
      responseBody ?? { success: true },
    );

    return responseBody ?? { success: true, message: 'Notification sent' };
  } catch (error) {
    console.error(`[API] Failed to send ${type} notification:`, error);
    throw error;
  }
};
