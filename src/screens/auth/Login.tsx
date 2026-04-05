import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Image } from 'react-native';
import { COLORS } from '../../constants/colors/colors';
import { showToast } from '../../hooks/useToast';
import { useAuthForm } from '../../hooks/useAuthForm';
import { googleLogin, loginUser } from '../../services/auth';
import { syncAuthenticatedUser } from '../../services/authService';
import styles from './styles';

const googleIconImage = require('../../assets/images/googleIcon.png');

type LoginProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

// const GoogleIcon = () => (
//   <View style={styles.googleIconBadge}>
//     <Text style={styles.googleIconLetter}>G</Text>
//   </View>
// );

const Login = ({ navigation }: LoginProps) => {
  const form = useAuthForm({ mode: 'login' });
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const isBusy = form.isSubmitting || isGoogleLoading;
  const isLoginDisabled = form.isButtonDisabled || isGoogleLoading;
  const buttonColors = isLoginDisabled
    ? [COLORS.border.default, COLORS.border.default]
    : [...COLORS.gradients.authButton];

  const handleLogin = async () => {
    await form.submit(async values => {
      const user = await loginUser(values.email, values.password);

      let successMessage = 'Login successful';
      try {
        await syncAuthenticatedUser(user);
      } catch {
        successMessage = 'Login successful. Profile sync is pending.';
      }

      showToast(successMessage, 'success');
    });
  };

  const handleGoogleLogin = async () => {
    form.clearFormError();
    setIsGoogleLoading(true);

    try {
      const user = await googleLogin();

      let successMessage = `Welcome ${user.displayName || user.email}`;
      try {
        await syncAuthenticatedUser(user);
      } catch {
        successMessage = `${successMessage}. Profile sync is pending.`;
      }

      showToast(successMessage, 'success');
    } catch (error) {
      form.setSubmissionError(error, 'Unable to sign in with Google.');
    } finally {
      setIsGoogleLoading(false);
    }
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
            <Text style={styles.badgeText}>Secure Sign In</Text>
          </View>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Continue your devotional journey with your saved account.
          </Text>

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
              placeholder="Enter your password"
              placeholderTextColor={COLORS.text.muted}
              style={[
                styles.input,
                form.getFieldError('password') ? styles.inputError : null,
              ]}
              secureTextEntry
              value={form.values.password}
              onChangeText={value => form.handleChange('password', value)}
              onBlur={() => form.handleBlur('password')}
              textContentType="password"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              editable={!isBusy}
              returnKeyType="done"
              onSubmitEditing={() => {
                void handleLogin();
              }}
            />
            {form.getFieldError('password') ? (
              <Text style={styles.errorText}>
                {form.getFieldError('password')}
              </Text>
            ) : null}
          </View>

          {form.formError ? (
            <View style={styles.formErrorBox}>
              <Text style={styles.formError}>{form.formError}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={() => {
              void handleLogin();
            }}
            activeOpacity={0.88}
            disabled={isLoginDisabled}
            style={[styles.buttonWrapper, isLoginDisabled && styles.disabledButton]}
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
                  {form.isSubmitting ? 'Signing in...' : 'Login'}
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
            onPress={() => {
              void handleGoogleLogin();
            }}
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
                <Image source={googleIconImage} style={{ width: 20, height: 20, marginEnd: 10 }} />
              )}
              <Text style={styles.googleText}>
                {isGoogleLoading
                  ? 'Connecting to Google...'
                  : 'Sign in with Google'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            style={styles.linkButton}
            disabled={isBusy}
          >
            <Text style={styles.linkText}>
              Don&apos;t have an account? Register
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default Login;
