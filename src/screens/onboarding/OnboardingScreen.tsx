import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OnboardingIllustration } from '../../components/OnboardingIllustration';
import { OnboardingNextButton } from '../../components/OnboardingNextButton';
import { colors } from '../../theme/colors';
import { useResponsive } from '../../utils/responsive';
import { useOnboarding } from './useOnboarding';

export function OnboardingScreen() {
  const { handleContinue } = useOnboarding();
  const { rs, horizontalPadding } = useResponsive();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <OnboardingIllustration />

        <View
          style={[
            styles.bottomSection,
            {paddingHorizontal: horizontalPadding, paddingBottom: rs(8)},
          ]}>
          <Text
            style={[
              styles.title,
              {
                fontSize: rs(34),
                lineHeight: rs(40),
                marginBottom: rs(10),
              },
            ]}
          >
            Your Credit Score
          </Text>

          <Text
            style={[
              styles.description,
              {
                fontSize: rs(16),
                lineHeight: rs(22),
              },
            ]}
          >
            We provide you with the tools to monitor, understand, and improve
            your credit score.
          </Text>

          <View style={[styles.buttonRow, { marginTop: rs(20) }]}>
            <OnboardingNextButton onPress={handleContinue} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  bottomSection: {
    flexShrink: 0,
    width: '100%',
  },
  title: {
    fontWeight: '400',
    color: colors.black,
  },
  description: {
    fontWeight: '400',
    color: '#6B6B6B',
  },
  buttonRow: {
    alignItems: 'flex-end',
    width: '100%',
  },
});
