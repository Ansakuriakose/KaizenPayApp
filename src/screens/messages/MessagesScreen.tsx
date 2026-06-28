import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {MessageItem} from '../../components/MessageItem';
import {PrimaryButton} from '../../components/PrimaryButton';
import {ScreenHeader} from '../../components/ScreenHeader';
import {SearchBar} from '../../components/SearchBar';
import {colors} from '../../theme/colors';
import {useResponsive} from '../../utils/responsive';
import {useMessages} from './useMessages';

export function MessagesScreen() {
  const {
    searchQuery,
    setSearchQuery,
    sections,
    handleBack,
    handleForward,
    handleStartNewChat,
  } = useMessages();
  const {rs, horizontalPadding} = useResponsive();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.screen}>
        <ScreenHeader
          title="Messages"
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
          ]}>
          <View
            style={[
              styles.searchContainer,
              {
                paddingHorizontal: horizontalPadding,
                paddingTop: rs(16),
                paddingBottom: rs(16),
              },
            ]}>
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              {
                paddingHorizontal: horizontalPadding,
                paddingBottom: rs(160),
              },
            ]}
            showsVerticalScrollIndicator={false}>
            <View style={{gap: rs(12)}}>
              {sections.map(section => (
                <View key={section.title} style={{gap: rs(12)}}>
                  <View style={styles.sectionHeader}>
                    <Text
                      style={[
                        styles.sectionTitle,
                        {fontSize: rs(16), lineHeight: rs(19)},
                      ]}>
                      {section.title}
                    </Text>
                    {section.date ? (
                      <Text
                        style={[
                          styles.sectionDate,
                          {fontSize: rs(13), lineHeight: rs(16)},
                        ]}>
                        {section.date}
                      </Text>
                    ) : null}
                  </View>

                  <View style={{gap: rs(12)}}>
                    {section.data.map(item => (
                      <MessageItem key={item.id} item={item} />
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>

          <View
            style={[
              styles.bottomBar,
              {
                paddingHorizontal: rs(31),
                paddingTop: rs(16),
                paddingBottom: rs(90),
              },
            ]}>
            <PrimaryButton
              title="Start a new chat"
              onPress={handleStartNewChat}
              variant="login"
            />
          </View>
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
  searchContainer: {
    maxWidth: 370,
    alignSelf: 'center',
    width: '100%',
    backgroundColor: colors.white,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    maxWidth: 370,
    alignSelf: 'center',
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontWeight: '400',
    color: colors.textPrimary,
    letterSpacing: 0.01,
  },
  sectionDate: {
    fontWeight: '400',
    color: colors.messageDate,
    letterSpacing: 0.01,
  },
  bottomBar: {
    backgroundColor: colors.white,
    borderTopWidth: 0,
  },
});
