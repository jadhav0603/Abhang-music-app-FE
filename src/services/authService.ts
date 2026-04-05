import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { Platform } from 'react-native';

type SavedUser = {
  _id: string;
  name: string;
  email: string;
  firebaseUID: string;
  createdAt: string;
};

type SaveUserPayload = {
  name: string;
  email: string;
  firebaseUID: string;
};

type SaveUserResponse = {
  success: boolean;
  message: string;
  user?: SavedUser;
  token?: string;
};

export type SaveUserResult = {
  status: 'created' | 'existing';
  message: string;
  user: SavedUser;
  token?: string;
};

type ParsedResponseBody = {
  json: SaveUserResponse | null;
  text: string | null;
};

const API_HOST = Platform.select({
  android: '10.0.2.2',
  ios: 'localhost',
  default: 'localhost',
});

export const API_BASE_URL = `http://${API_HOST}:5000`;
const SAVE_USER_ENDPOINT = `${API_BASE_URL}/api/auth/save-user`;

const getErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error.trim();
  }

  return fallback;
};

const getFallbackName = (name?: string | null, email?: string | null) => {
  const trimmedName = name?.trim();
  if (trimmedName) {
    return trimmedName;
  }

  const emailPrefix = email?.split('@')[0]?.trim();
  return emailPrefix || 'User';
};

const extractTextMessage = (value?: string | null) => {
  if (!value) {
    return null;
  }

  const normalizedText = value
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return normalizedText || null;
};

const parseResponseBody = async (
  response: Response,
): Promise<ParsedResponseBody> => {
  try {
    const text = await response.text();

    if (!text.trim()) {
      return {
        json: null,
        text: null,
      };
    }

    try {
      return {
        json: JSON.parse(text) as SaveUserResponse,
        text,
      };
    } catch {
      return {
        json: null,
        text,
      };
    }
  } catch {
    return {
      json: null,
      text: null,
    };
  }
};

const isExistingUserResponse = (
  statusCode: number,
  message?: string | null,
) => {
  return (
    statusCode === 409 ||
    message?.trim().toLowerCase() === 'user already exists.'
  );
};

const buildPayload = (
  user: FirebaseAuthTypes.User,
  fallbackName?: string,
): SaveUserPayload => {
  const email = user.email?.trim().toLowerCase() ?? '';
  const firebaseUID = user.uid.trim();
  const name = getFallbackName(user.displayName || fallbackName, email);

  if (!email || !firebaseUID) {
    throw new Error('Authenticated user email or Firebase UID is missing.');
  }

  return {
    name,
    email,
    firebaseUID,
  };
};

export const saveUserToBackend = async (
  user: FirebaseAuthTypes.User,
  fallbackName?: string,
): Promise<SaveUserResult> => {
  const payload = buildPayload(user, fallbackName);

  let response: Response;

  try {
    response = await fetch(SAVE_USER_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new Error(
      `Unable to reach backend at ${SAVE_USER_ENDPOINT}. ${getErrorMessage(
        error,
        'Check that the backend server is running.',
      )}`,
    );
  }

  const { json, text } = await parseResponseBody(response);
  const responseMessage = json?.message?.trim() || extractTextMessage(text);
  const fallbackMessage = `Unable to save user profile. HTTP ${response.status}.`;
  const message = responseMessage || fallbackMessage;
  const userStatus =
    response.status === 201 || !isExistingUserResponse(response.status, message)
      ? 'created'
      : 'existing';

  if (!response.ok && userStatus !== 'existing') {
    throw new Error(
      `Backend save failed (${response.status}) at ${SAVE_USER_ENDPOINT}: ${message}`,
    );
  }

  if (!json?.user && userStatus !== 'existing') {
    throw new Error('Backend did not return the saved user.');
  }

  return {
    status: userStatus,
    message,
    user: json?.user ?? {
      _id: '',
      name: payload.name,
      email: payload.email,
      firebaseUID: payload.firebaseUID,
      createdAt: '',
    },
    token: json?.token,
  };
};

export const syncAuthenticatedUser = async (
  user: FirebaseAuthTypes.User,
  fallbackName?: string,
) => {
  try {
    return await saveUserToBackend(user, fallbackName);
  } catch (error) {
    throw new Error(
      getErrorMessage(error, 'Unable to sync the authenticated user.'),
    );
  }
};
