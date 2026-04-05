import { googleLogin } from '../services/auth';

export const useGoogleLogin = () => {
  const signIn = async () => {
    return googleLogin();
  };

  return { signIn };
};
