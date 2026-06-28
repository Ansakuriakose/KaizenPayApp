import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../assets/images';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SectionHeader } from '../../components/SectionHeader';
import { SettingRow } from '../../components/SettingRow';
import { colors } from '../../theme/colors';
import { useResponsive } from '../../utils/responsive';
import { useProfile } from './useProfile';

export function ProfileScreen() {
  const {
    user,
    faceIdEnabled,
    fingerprintEnabled,
    darkModeEnabled,
    pushNotificationsEnabled,
    paymentRemindersEnabled,
    emailNotificationsEnabled,
    smsNotificationsEnabled,
    setFaceIdEnabled,
    setFingerprintEnabled,
    setDarkModeEnabled,
    setPushNotificationsEnabled,
    setPaymentRemindersEnabled,
    setEmailNotificationsEnabled,
    setSmsNotificationsEnabled,
    handleBack,
    handleForward,
    handleLogout,
  } = useProfile();
  const { rs, horizontalPadding } = useResponsive();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.screen}>
        <ScreenHeader
          title="Profile"
          onBack={handleBack}
          onForward={handleForward}
          variant="sheet"
        />

        <View
          style={[
            styles.contentSheet,
            {
              borderTopLeftRadius: rs(40),
              borderTopRightRadius: rs(40),
            },
          ]}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              {
                paddingHorizontal: horizontalPadding,
                paddingTop: rs(31),
                paddingBottom: rs(120),
              },
            ]}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ gap: rs(32) }}>
              <View style={[styles.profileHeader, { gap: rs(12) }]}>
                <View
                  style={[
                    styles.avatar,
                    {
                      width: rs(168),
                      height: rs(168),
                      borderRadius: rs(84),
                    },
                  ]}
                >
                  <Image
                    source={images.profileImage}
                    style={{
                      width: rs(168),
                      height: rs(168),
                      borderRadius: rs(84),
                    }}
                    resizeMode="cover"
                    accessibilityLabel={`${user.name} profile photo`}
                  />
                </View>
                <Text
                  style={[
                    styles.name,
                    { fontSize: rs(24), lineHeight: rs(29) },
                  ]}
                >
                  {user.name}
                </Text>
              </View>

              <View style={{ gap: rs(24) }}>
                <View
                  style={[
                    styles.card,
                    {
                      borderRadius: rs(12),
                      gap: rs(12),
                    },
                  ]}
                >
                  <SettingRow
                    icon="mail-outline"
                    title="Email"
                    value={user.email}
                  />
                  <SettingRow
                    image={images.phone}
                    title="Phone"
                    value={user.phone}
                  />
                  <SettingRow
                    image={images.dob}
                    title="DOB"
                    value={user.dob}
                  />
                </View>

                <View style={{ gap: rs(16) }}>
                  <SectionHeader title="Security" />
                  <View style={{ gap: rs(12) }}>
                    <SettingRow
                      image={images.face}
                      title="Face ID"
                      subtitle="Use Face ID to unlock the app"
                      showToggle
                      toggleValue={faceIdEnabled}
                      onToggle={setFaceIdEnabled}
                    />
                    <SettingRow
                      icon="finger-print-outline"
                      title="Fingerprint"
                      subtitle="Use Fingerprint to unlock the app"
                      showToggle
                      toggleValue={fingerprintEnabled}
                      onToggle={setFingerprintEnabled}
                    />
                  </View>
                </View>

                <View style={{ gap: rs(16) }}>
                  <SectionHeader title="Appearance" />
                  <SettingRow
                    icon="moon-outline"
                    title="Dark Mode"
                    subtitle="Toggle dark mode on and off"
                    showToggle
                    toggleValue={darkModeEnabled}
                    onToggle={setDarkModeEnabled}
                  />
                </View>

                <View style={{ gap: rs(16) }}>
                  <SectionHeader title="Notifications" />
                  <View
                    style={[
                      styles.card,
                      {
                        borderRadius: rs(12),
                        gap: rs(12),
                      },
                    ]}
                  >
                    <SettingRow
                      icon="notifications-outline"
                      title="Push Notifications"
                      subtitle="Receive push notifications"
                      showToggle
                      toggleValue={pushNotificationsEnabled}
                      onToggle={setPushNotificationsEnabled}
                    />
                    <SettingRow
                      icon="notifications-outline"
                      title="Payments Reminders"
                      subtitle="Receive payment reminders"
                      showToggle
                      toggleValue={paymentRemindersEnabled}
                      onToggle={setPaymentRemindersEnabled}
                    />
                    <SettingRow
                      icon="mail-outline"
                      title="Email Notifications"
                      subtitle="Get Important updates via email"
                      showToggle
                      toggleValue={emailNotificationsEnabled}
                      onToggle={setEmailNotificationsEnabled}
                    />
                    <SettingRow
                      icon="chatbubble-outline"
                      title="SMS Notifications"
                      subtitle="Receive text messages alerts"
                      showToggle
                      toggleValue={smsNotificationsEnabled}
                      onToggle={setSmsNotificationsEnabled}
                    />
                  </View>
                </View>

                <View style={{ gap: rs(12) }}>
                  <SectionHeader title="Danger Zone" variant="danger" />
                  <View
                    style={[
                      styles.card,
                      {
                        borderRadius: rs(12),
                        padding: rs(16),
                      },
                    ]}
                  >
                    <PrimaryButton
                      title="Log Out"
                      onPress={handleLogout}
                      variant="danger"
                    />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.homeBackground,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.homeBackground,
  },
  contentSheet: {
    flex: 1,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    maxWidth: 370,
    alignSelf: 'center',
    width: '100%',
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatar: {
    overflow: 'hidden',
  },
  name: {
    fontWeight: '500',
    color: colors.label,
    textAlign: 'center',
    letterSpacing: 0.01,
  },
  card: {
    backgroundColor: colors.white,
  },
});
