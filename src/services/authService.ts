import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { Platform } from 'react-native';

type SaveUserPayload = {
  name: string;
  email: string;
  firebaseUID: string;
};

type SavedUser = {
  _id: string;
  name: string;
  email: string;
  firebaseUID: string;
  createdAt: string;
};

type SaveUserResponse = {
  success: boolean;
  message: string;
  user: SavedUser;
  token?: string;
};

const API_HOST = Platform.select({
  android: '10.0.2.2',
  ios: 'localhost',
  default: 'localhost',
});

export const API_BASE_URL = `http://${API_HOST}:5000`;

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

const parseJsonResponse = async (response: Response) => {
  try {
    return (await response.json()) as SaveUserResponse | { message?: string };
  } catch {
    return null;
  }
};

export const saveUserAfterAuth = async (
  payload: SaveUserPayload,
): Promise<SaveUserResponse> => {
  const email = payload.email.trim().toLowerCase();
  const firebaseUID = payload.firebaseUID.trim();
  const name = getFallbackName(payload.name, email);

  if (!email || !firebaseUID) {
    throw new Error('Missing user information required for profile sync.');
  }

  const response = await fetch(`${API_BASE_URL}/api/auth/save-user`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      firebaseUID,
    }),
  });

  const data = await parseJsonResponse(response);

  if (!response.ok) {
    const message =
      data && 'message' in data && data.message
        ? data.message
        : 'Unable to save user profile.';

    throw new Error(message);
  }

  return data as SaveUserResponse;
};

export const syncAuthenticatedUser = async (
  user: FirebaseAuthTypes.User,
  fallbackName?: string,
) => {
  if (!user.email) {
    throw new Error('Authenticated user email is missing.');
  }

  try {
    return await saveUserAfterAuth({
      name: user.displayName || fallbackName || '',
      email: user.email,
      firebaseUID: user.uid,
    });
  } catch (error) {
    throw new Error(
      getErrorMessage(error, 'Unable to sync the authenticated user.'),
    );
  }
};
