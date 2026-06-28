import React from 'react';
import {Image, Platform, StyleSheet, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ionicons from '@react-native-vector-icons/ionicons';
import {images} from '../assets/images';
import {HomeScreen} from '../screens/home/HomeScreen';
import {LoginScreen} from '../screens/login/LoginScreen';
import {MessagesScreen} from '../screens/messages/MessagesScreen';
import {OnboardingScreen} from '../screens/onboarding/OnboardingScreen';
import {PlaceholderScreen} from '../screens/placeholder/PlaceholderScreen';
import {ProfileScreen} from '../screens/profile/ProfileScreen';
import {colors} from '../theme/colors';
import type {MainTabParamList, RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function InsightsScreen() {
  return <PlaceholderScreen title="Insights" />;
}

function WalletScreen() {
  return <PlaceholderScreen title="Wallet" />;
}

const TAB_ICONS: Record<
  Exclude<keyof MainTabParamList, 'Profile'>,
  {active: string; inactive: string}
> = {
  Home: {active: 'home', inactive: 'home-outline'},
  Messages: {active: 'chatbubbles', inactive: 'chatbubbles-outline'},
  Insights: {active: 'moon', inactive: 'moon-outline'},
  Wallet: {active: 'card', inactive: 'card-outline'},
};

const TAB_LABELS: Partial<Record<keyof MainTabParamList, string>> = {
  Home: 'Home',
  Messages: 'Message',
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarShowLabel:
          route.name === 'Home' || route.name === 'Messages',
        tabBarLabel: ({focused}) => {
          const label = TAB_LABELS[route.name];
          if (!label || !focused) {
            return '';
          }
          return label;
        },
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderTopWidth: 0,
          height: Platform.OS === 'ios' ? 70 : 64,
          marginHorizontal: 12,
          marginBottom: Platform.OS === 'ios' ? 24 : 12,
          borderRadius: 100,
          paddingBottom: Platform.OS === 'ios' ? 8 : 8,
          paddingTop: 8,
          shadowColor: '#000',
          shadowOffset: {width: 0, height: -1},
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 2,
        },
        tabBarIcon: ({focused, color, size}) => {
          if (route.name === 'Profile') {
            const avatarSize = 44;
            return (
              <View
                style={[
                  styles.profileTabIcon,
                  {
                    width: avatarSize,
                    height: avatarSize,
                    borderRadius: avatarSize / 2,
                    borderWidth: focused ? 2 : 0,
                    borderColor: colors.primary,
                  },
                ]}>
                <Image
                  source={images.profileImage}
                  style={{
                    width: avatarSize - (focused ? 4 : 0),
                    height: avatarSize - (focused ? 4 : 0),
                    borderRadius: (avatarSize - (focused ? 4 : 0)) / 2,
                  }}
                  resizeMode="cover"
                  accessibilityLabel="Profile"
                />
              </View>
            );
          }

          const icons = TAB_ICONS[route.name];
          return (
            <Ionicons
              name={(focused ? icons.active : icons.inactive) as never}
              size={size}
              color={color}
            />
          );
        },
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Insights" component={InsightsScreen} />
      <Tab.Screen name="Wallet" component={WalletScreen} />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{tabBarShowLabel: false}}
      />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  profileTabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
});
