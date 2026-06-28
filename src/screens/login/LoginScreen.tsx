import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import {CustomTextInput} from '../../components/CustomTextInput';
import {KojoLogo} from '../../components/KojoLogo';
import {PhoneNumberInput} from '../../components/PhoneNumberInput';
import {PrimaryButton} from '../../components/PrimaryButton';
import {colors} from '../../theme/colors';
import {useResponsive} from '../../utils/responsive';
import {useLogin} from './useLogin';

export function LoginScreen() {
  const {
    form,
    errors,
    keepLoggedIn,
    loading,
    updateField,
    blurField,
    setKeepLoggedIn,
    handleLogin,
    handleSignUp,
    handleBiometricLogin,
  } = useLogin();
  const {rs, horizontalPadding} = useResponsive();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: horizontalPadding,
              paddingBottom: rs(24),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <KojoLogo style={{marginTop: rs(85), marginBottom: rs(32)}} />

          <View style={styles.form}>
            <PhoneNumberInput
              value={form.phoneNumber}
              error={errors.phoneNumber}
              onChangeText={v => updateField('phoneNumber', v)}
              onBlurField={() => blurField('phoneNumber')}
            />

            <CustomTextInput
              label="First Name"
              required
              placeholder="Enter Your First Name"
              value={form.firstName}
              error={errors.firstName}
              onChangeText={v => updateField('firstName', v)}
              onBlurField={() => blurField('firstName')}
              autoCapitalize="words"
            />

            <CustomTextInput
              label="Last Name"
              required
              placeholder="Enter Your Last Name"
              value={form.lastName}
              error={errors.lastName}
              onChangeText={v => updateField('lastName', v)}
              onBlurField={() => blurField('lastName')}
              autoCapitalize="words"
            />

            <CustomTextInput
              label="Email Address"
              required
              placeholder="Enter Your Email"
              value={form.email}
              error={errors.email}
              onChangeText={v => updateField('email', v)}
              onBlurField={() => blurField('email')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <TouchableOpacity
              style={[styles.biometricRow, {gap: rs(8), marginTop: rs(0)}]}
              onPress={handleBiometricLogin}
              activeOpacity={0.7}>
              <View style={[styles.biometricIcon, {width: rs(24), height: rs(24)}]}>
                <Ionicons
                  name="finger-print-outline"
                  size={rs(20)}
                  color={colors.primary}
                />
              </View>
              <Text style={[styles.biometricText, {fontSize: rs(13), lineHeight: rs(16)}]}>
                Use Biometric Login
              </Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.bottomSection, {gap: rs(8), marginTop: rs(32)}]}>
            <PrimaryButton
              title="Log In"
              onPress={handleLogin}
              loading={loading}
              variant="login"
            />

            <View style={styles.toggleRow}>
              <Text style={[styles.toggleLabel, {fontSize: rs(13), lineHeight: rs(16)}]}>
                Keep me logged in
              </Text>
              <Switch
                value={keepLoggedIn}
                onValueChange={setKeepLoggedIn}
                trackColor={{false: colors.toggleTrack, true: colors.primary}}
                thumbColor={colors.white}
              />
            </View>

            <TouchableOpacity
              style={styles.signUpRow}
              onPress={handleSignUp}
              activeOpacity={0.7}>
              <Text style={[styles.signUpText, {fontSize: rs(13), lineHeight: rs(16)}]}>
                Don't have an account?{' '}
                <Text style={styles.signUpLink}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    maxWidth: 370,
    alignSelf: 'center',
    width: '100%',
  },
  form: {
    width: '100%',
  },
  biometricRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  biometricIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  biometricText: {
    color: colors.helperText,
    fontWeight: '400',
    letterSpacing: 0.13,
  },
  bottomSection: {
    width: '100%',
    marginTop: 'auto',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleLabel: {
    color: colors.helperText,
    fontWeight: '400',
    letterSpacing: 0.13,
  },
  signUpRow: {
    alignItems: 'center',
    paddingTop: 4,
  },
  signUpText: {
    color: colors.helperText,
    fontWeight: '400',
    letterSpacing: 0.13,
    textAlign: 'center',
  },
  signUpLink: {
    color: colors.helperText,
    textDecorationLine: 'underline',
  },
});
