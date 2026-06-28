import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../../navigation/types';

export function useProfile() {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);
  const [fingerprintEnabled, setFingerprintEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [pushNotificationsEnabled, setPushNotificationsEnabled] =
    useState(false);
  const [paymentRemindersEnabled, setPaymentRemindersEnabled] = useState(false);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] =
    useState(false);
  const [smsNotificationsEnabled, setSmsNotificationsEnabled] = useState(false);

  const handleBack = useCallback(() => {
    // navigation.navigate('Messages');
  }, [navigation]);

  const handleForward = useCallback(() => {
    // navigation.navigate('Home');
  }, [navigation]);

  const handleLogout = useCallback(() => {}, []);

  return {
    user: {
      name: 'Sarah Joe',
      email: 'Sample@example.com',
      phone: '(988) 000- 8888',
      dob: '01 Jan 1990',
    },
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
  };
}
