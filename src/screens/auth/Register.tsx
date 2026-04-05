import React, { useState } from 'react';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../../constants/colors/colors';
import { showToast } from '../../hooks/useToast';
import { useAuthForm } from '../../hooks/useAuthForm';
import { googleLogin, registerUser } from '../../services/auth';
import { saveUserToBackend } from '../../services/authService';
import styles from './styles';

const googleIconImage = require('../../assets/images/googleIcon.png');

type RegisterProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
  route: {
    params?: {
      email?: string;
    };
  };
};

const Register = ({ route, navigation }: RegisterProps) => {
  const form = useAuthForm({
    mode: 'register',
    initialValues: {
      email: route.params?.email || '',
    },
  });
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const isBusy = form.isSubmitting || isGoogleLoading;
  const isRegisterDisabled = form.isButtonDisabled || isGoogleLoading;
  const buttonColors = isRegisterDisabled
    ? [COLORS.border.default, COLORS.border.default]
    : [...COLORS.gradients.authButton];

  const syncUserToBackend = async (
    user: FirebaseAuthTypes.User,
    fallbackName?: string,
  ) => {
    try {
      const result = await saveUserToBackend(user, fallbackName);

      if (result.status === 'existing') {
        console.info('[Auth] User already exists in backend:', result.user.email);
        return;
      }

      console.info('[Auth] User saved to backend successfully:', result.user.email);
    } catch (error) {
      console.error('[Auth] Failed to save user to backend:', error);
    }
  };

  const handleRegister = async () => {
    await form.submit(async values => {
      const user = await registerUser(values.name, values.email, values.password);
      await syncUserToBackend(user, values.name);
      showToast('Account created successfully', 'success');
    });
  };

  const handleGoogleLogin = async () => {
    form.clearFormError();
    setIsGoogleLoading(true);

    try {
      const user = await googleLogin();
      await syncUserToBackend(user);
      showToast(`Welcome ${user.displayName || user.email}`, 'success');
    } catch (error) {
      form.setSubmissionError(error, 'Unable to sign in with Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleRegisterPress = () => {
    handleRegister().catch(error => {
      console.error('[Auth] Registration flow failed:', error);
    });
  };

  const handleGoogleLoginPress = () => {
    handleGoogleLogin().catch(error => {
      console.error('[Auth] Google login flow failed:', error);
    });
  };

  return (
    <LinearGradient
      colors={['#EEF4FF', '#F8FAFC', '#FFFFFF']}
      style={styles.container}
    >
      <View style={styles.backgroundOrbTop} />
      <View style={styles.backgroundOrbBottom} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Create Account</Text>
          </View>

          <Text style={styles.title}>Register</Text>
          <Text style={styles.subtitle}>
            Build your personal space to continue listening across sessions.
          </Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Full Name</Text>
            <TextInput
              placeholder="Enter your full name"
              placeholderTextColor={COLORS.text.muted}
              style={[
                styles.input,
                form.getFieldError('name') ? styles.inputError : null,
              ]}
              value={form.values.name}
              onChangeText={value => form.handleChange('name', value)}
              onBlur={() => form.handleBlur('name')}
              textContentType="name"
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="name"
              editable={!isBusy}
              returnKeyType="next"
            />
            {form.getFieldError('name') ? (
              <Text style={styles.errorText}>{form.getFieldError('name')}</Text>
            ) : null}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Email Address</Text>
            <TextInput
              placeholder="Enter your email"
              placeholderTextColor={COLORS.text.muted}
              style={[
                styles.input,
                form.getFieldError('email') ? styles.inputError : null,
              ]}
              value={form.values.email}
              onChangeText={value => form.handleChange('email', value)}
              onBlur={() => form.handleBlur('email')}
              keyboardType="email-address"
              textContentType="emailAddress"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              editable={!isBusy}
              returnKeyType="next"
            />
            {form.getFieldError('email') ? (
              <Text style={styles.errorText}>{form.getFieldError('email')}</Text>
            ) : null}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Password</Text>
            <TextInput
              placeholder="Create a password"
              placeholderTextColor={COLORS.text.muted}
              style={[
                styles.input,
                form.getFieldError('password') ? styles.inputError : null,
              ]}
              value={form.values.password}
              onChangeText={value => form.handleChange('password', value)}
              onBlur={() => form.handleBlur('password')}
              secureTextEntry
              textContentType="newPassword"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password-new"
              editable={!isBusy}
              returnKeyType="next"
            />
            {form.getFieldError('password') ? (
              <Text style={styles.errorText}>
                {form.getFieldError('password')}
              </Text>
            ) : null}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Confirm Password</Text>
            <TextInput
              placeholder="Confirm your password"
              placeholderTextColor={COLORS.text.muted}
              style={[
                styles.input,
                form.getFieldError('confirmPassword')
                  ? styles.inputError
                  : null,
              ]}
              value={form.values.confirmPassword}
              onChangeText={value => form.handleChange('confirmPassword', value)}
              onBlur={() => form.handleBlur('confirmPassword')}
              secureTextEntry
              textContentType="password"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              editable={!isBusy}
              returnKeyType="done"
              onSubmitEditing={handleRegisterPress}
            />
            {form.getFieldError('confirmPassword') ? (
              <Text style={styles.errorText}>
                {form.getFieldError('confirmPassword')}
              </Text>
            ) : null}
          </View>

          {form.formError ? (
            <View style={styles.formErrorBox}>
              <Text style={styles.formError}>{form.formError}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={handleRegisterPress}
            activeOpacity={0.88}
            disabled={isRegisterDisabled}
            style={[
              styles.buttonWrapper,
              isRegisterDisabled && styles.disabledButton,
            ]}
          >
            <LinearGradient colors={buttonColors} style={styles.primaryButton}>
              <View style={styles.buttonContent}>
                {form.isSubmitting ? (
                  <ActivityIndicator
                    size="small"
                    color={COLORS.common.white}
                    style={styles.buttonLoader}
                  />
                ) : null}
                <Text style={styles.primaryButtonText}>
                  {form.isSubmitting ? 'Creating account...' : 'Register'}
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.separatorRow}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>OR CONTINUE WITH</Text>
            <View style={styles.separatorLine} />
          </View>

          <TouchableOpacity
            onPress={handleGoogleLoginPress}
            style={[styles.googleButton, isBusy && styles.disabledButton]}
            disabled={isBusy}
            activeOpacity={0.88}
          >
            <View style={styles.googleButtonContent}>
              {isGoogleLoading ? (
                <ActivityIndicator
                  size="small"
                  color={COLORS.brand.google}
                  style={styles.buttonLoader}
                />
              ) : (
                <Image
                  source={googleIconImage}
                  style={styles.googleIconImage}
                />
              )}
              <Text style={styles.googleText}>
                {isGoogleLoading
                  ? 'Connecting to Google...'
                  : 'Sign in with Google'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={styles.linkButton}
            disabled={isBusy}
          >
            <Text style={styles.linkText}>Already have an account? Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default Register;
