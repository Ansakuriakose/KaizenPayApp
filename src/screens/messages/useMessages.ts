import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { MessageItemData } from '../../components/MessageItem';
import type { MainTabParamList } from '../../navigation/types';

const TODAY_MESSAGES: MessageItemData[] = [
  {
    id: '1',
    title: 'Premium Credit Solutions',
    preview:
      'Payment confirmed! Your receipt will arrive in your email shortly.',
    time: '2hr ago',
    status: 'active',
  },
  {
    id: '2',
    title: 'Standard Payment Services',
    preview:
      "We got your request. It's under review and you'll be notified once approved.",
    time: '2day ago',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Basic Financial Support',
    preview:
      'Payment recorded successfully. A confirmation email and SMS are on the way.',
    time: '2day ago',
    status: 'read',
  },
];

const OLDER_MESSAGES: MessageItemData[] = [
  {
    id: '4',
    title: 'Nova Finance Group',
    preview: "Your payment went through! We've sent a receipt to your email.",
    time: '3hr ago',
    status: 'active',
  },
  {
    id: '5',
    title: 'Global Transfer Solutions',
    preview:
      "We received your request and are reviewing it. We'll notify you upon approval.",
    time: '1 day ago',
    status: 'pending',
  },
  {
    id: '6',
    title: 'Worldwide Money Transfer',
    preview:
      "Your request is under review. We'll send a notification once it's approved.",
    time: '6hr ago',
    status: 'pending',
  },
];

export type MessageSection = {
  title: string;
  date?: string;
  data: MessageItemData[];
};

export function useMessages() {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const [searchQuery, setSearchQuery] = useState('');

  const sections = useMemo<MessageSection[]>(() => {
    const all = [...TODAY_MESSAGES, ...OLDER_MESSAGES];
    const filtered = all.filter(
      m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.preview.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const today = filtered.filter(m => TODAY_MESSAGES.some(t => t.id === m.id));
    const older = filtered.filter(m => OLDER_MESSAGES.some(o => o.id === m.id));

    const result: MessageSection[] = [];
    if (today.length > 0) {
      result.push({ title: 'Today', date: '12/10/24', data: today });
    }
    if (older.length > 0) {
      result.push({ title: '12/10/24', data: older });
    }
    return result;
  }, [searchQuery]);

  const handleBack = useCallback(() => {
    //navigation.navigate('Home');
  }, [navigation]);

  const handleForward = useCallback(() => {
    //navigation.navigate('Profile');
  }, [navigation]);

  const handleStartNewChat = useCallback(() => {}, []);

  return {
    searchQuery,
    setSearchQuery,
    sections,
    handleBack,
    handleForward,
    handleStartNewChat,
  };
}
