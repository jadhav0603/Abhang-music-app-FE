import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import {
  GoogleSignin,
  isSuccessResponse,
} from '@react-native-google-signin/google-signin';
import { googleSignInConfig } from '../utils/firebase';

let isGoogleSigninConfigured = false;

type ErrorWithMessage = {
  code?: string;
  message?: string;
};

const getErrorMessage = (error: unknown, fallback: string) => {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const { message } = error as ErrorWithMessage;
    if (typeof message === 'string' && message.length > 0) {
      return message;
    }
  }

  return fallback;
};

const isErrorWithDetails = (error: unknown): error is ErrorWithMessage => {
  return typeof error === 'object' && error !== null;
};

export const configureGoogleSignin = () => {
  if (isGoogleSigninConfigured) {
    return;
  }

  GoogleSignin.configure(googleSignInConfig);
  isGoogleSigninConfigured = true;
};

export const signUp = async (email: string, password: string) => {
  try {
    const user = await auth().createUserWithEmailAndPassword(email, password);
    return user;
  } catch (error: unknown) {
    throw getErrorMessage(error, 'Unable to create account.');
  }
};

export const login = async (email: string, password: string) => {
  try {
    const user = await auth().signInWithEmailAndPassword(email, password);
    return user;
  } catch (error: unknown) {
    throw getErrorMessage(error, 'Unable to sign in.');
  }
};

export const logout = async () => {
  try {
    await GoogleSignin.signOut();
  } catch {
    // Ignore Google session cleanup errors and always sign out Firebase.
  }
  await auth().signOut();
};

export const subscribeAuth = (
  callback: (user: FirebaseAuthTypes.User | null) => void,
) => {
  return auth().onAuthStateChanged(callback);
};

export const registerUser = async (
  username: string,
  email: string,
  password: string,
) => {
  const userCredential = await signUp(email, password);

  if (username.trim()) {
    await userCredential.user.updateProfile({
      displayName: username.trim(),
    });
  }

  return auth().currentUser ?? userCredential.user;
};

export const loginUser = async (email: string, password: string) => {
  const userCredential = await login(email, password);
  return userCredential.user;
};

export const logoutUser = async () => logout();

export const googleLogin = async () => {
  try {
    configureGoogleSignin();
    await GoogleSignin.hasPlayServices({
      showPlayServicesUpdateDialog: true,
    });

    const response = await GoogleSignin.signIn();
    if (!isSuccessResponse(response)) {
      throw new Error('Google sign-in was cancelled.');
    }

    const { idToken } = response.data;
    if (!idToken) {
      throw new Error(
        'Google Sign-In did not return an ID token. Add your Firebase Web client ID to src/utils/firebase.ts.',
      );
    }

    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    const userCredential = await auth().signInWithCredential(googleCredential);
    return userCredential.user;
  } catch (error: unknown) {
    if (
      isErrorWithDetails(error) &&
      (error.code === '10' || error.message?.includes('DEVELOPER_ERROR'))
    ) {
      throw new Error(
        'Google Sign-In is not fully configured for this app yet. Add the Android SHA-1 and SHA-256 fingerprints to Firebase, enable Google sign-in in Firebase Authentication, then download the updated google-services.json.',
      );
    }

    if (
      isErrorWithDetails(error) &&
      error.message?.includes('GoogleService-Info.plist was not found')
    ) {
      throw new Error(
        'GoogleService-Info.plist is missing from the iOS project. Download it from Firebase for your iOS app and add it to ios/RN_Vijay_Jadhav in Xcode.',
      );
    }

    throw new Error(getErrorMessage(error, 'Google sign-in failed.'));
  }
};
