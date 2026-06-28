import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../assets/images';
import { CreditScoreChart } from '../../components/CreditScoreChart';
import { CreditScoreGauge } from '../../components/CreditScoreGauge';
import { HomeCard } from '../../components/HomeCard';
import { HomeFab } from '../../components/HomeFab';
import { HomeInsightCard } from '../../components/HomeInsightCard';
import { QuickActionButton } from '../../components/QuickActionButton';
import { colors } from '../../theme/colors';
import { useResponsive } from '../../utils/responsive';
import { useHome } from './useHome';

export function HomeScreen() {
  const {
    userName,
    greeting,
    creditScore,
    creditStatus,
    creditChange,
    updateDate,
    chartData,
    quickActions,
    utilisationCard,
    creditFactors,
    handleNotificationPress,
    handleQuickAction,
    handleAddScore,
  } = useHome();
  const { rs, horizontalPadding } = useResponsive();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.screen}>
        <View
          style={[
            styles.header,
            {
              paddingHorizontal: horizontalPadding,
              marginTop: rs(24),
              marginBottom: rs(16),
            },
          ]}
        >
          <View style={[styles.headerText, { gap: rs(4) }]}>
            <Text
              style={[
                styles.greeting,
                { fontSize: rs(22), lineHeight: rs(27) },
              ]}
            >
              Hi, {userName}
            </Text>
            <Text
              style={[
                styles.subGreeting,
                { fontSize: rs(16), lineHeight: rs(19) },
              ]}
            >
              {greeting}
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleNotificationPress}
            activeOpacity={0.7}
            style={[
              styles.notificationButton,
              {
                width: rs(44),
                height: rs(44),
                borderRadius: rs(12),
              },
            ]}
          >
            <Image
              source={images.notification}
              style={{ width: rs(44), height: rs(44) }}
              resizeMode="contain"
              accessibilityLabel="Notifications"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.container}
          contentContainerStyle={[
            styles.content,
            {
              paddingHorizontal: horizontalPadding,
              paddingBottom: rs(100),
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ gap: rs(18) }}>
            <HomeCard
              style={{ paddingVertical: rs(20), paddingHorizontal: rs(12) }}
            >
              <CreditScoreGauge
                score={creditScore}
                status={creditStatus}
                change={creditChange}
                updateDate={updateDate}
              />
            </HomeCard>

            <HomeCard
              style={{ paddingVertical: rs(16), paddingHorizontal: rs(12) }}
            >
              <View style={[styles.quickActions, { gap: rs(11) }]}>
                {quickActions.map(action => (
                  <QuickActionButton
                    key={action.id}
                    image={action.image}
                    label={action.label}
                    backgroundColor={action.backgroundColor}
                    onPress={() => handleQuickAction(action.id)}
                  />
                ))}
              </View>
            </HomeCard>

            <View style={{ gap: rs(12) }}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontSize: rs(16), lineHeight: rs(24) },
                ]}
              >
                Credit Score History
              </Text>
              <HomeCard style={{ padding: rs(16) }}>
                <CreditScoreChart data={chartData} />
              </HomeCard>
            </View>

            <HomeInsightCard item={utilisationCard} />

            <View style={{ gap: rs(14) }}>
              <View style={{ gap: rs(4) }}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { fontSize: rs(16), lineHeight: rs(24) },
                  ]}
                >
                  Credit Factors
                </Text>
                <Text
                  style={[
                    styles.sectionSubtitle,
                    { fontSize: rs(14), lineHeight: rs(17) },
                  ]}
                >
                  Factors that effects your CIBIL Score
                </Text>
              </View>

              <View style={{ gap: rs(8) }}>
                {creditFactors.map(factor => (
                  <HomeInsightCard key={factor.id} item={factor} />
                ))}
              </View>
            </View>
          </View>
        </ScrollView>

        <View
          style={[
            styles.fabContainer,
            { right: horizontalPadding, bottom: rs(16) },
          ]}
        >
          <HomeFab onPress={handleAddScore} />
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
  container: {
    flex: 1,
  },
  content: {
    maxWidth: 371,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    maxWidth: 371,
    alignSelf: 'center',
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  greeting: {
    fontWeight: '700',
    color: colors.black,
  },
  subGreeting: {
    color: colors.subtitle,
    fontWeight: '400',
  },
  notificationButton: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sectionTitle: {
    fontWeight: '600',
    color: colors.label,
  },
  sectionSubtitle: {
    fontWeight: '400',
    color: colors.textMuted,
  },
  fabContainer: {
    position: 'absolute',
  },
});
