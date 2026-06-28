import {useCallback} from 'react';
import type {ImageSourcePropType} from 'react-native';
import {images} from '../../assets/images';
import type {InsightCardData} from '../../components/HomeInsightCard';
import {colors} from '../../theme/colors';

const CHART_DATA = [
  {month: 'Jan', score: 680},
  {month: 'Feb', score: 690},
  {month: 'Mar', score: 685},
  {month: 'Apr', score: 698},
  {month: 'May', score: 700},
  {month: 'Jun', score: 704},
];

type QuickAction = {
  id: string;
  image: ImageSourcePropType;
  label: string;
  backgroundColor: string;
};

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'pay',
    image: images.payMoney,
    label: 'Pay Money',
    backgroundColor: 'rgba(52, 106, 253, 0.1)',
  },
  {
    id: 'loan',
    image: images.loanRequest,
    label: 'Loan Request',
    backgroundColor: 'rgba(0, 184, 132, 0.1)',
  },
  {
    id: 'chat',
    image: images.chatSupport,
    label: 'Chat Support',
    backgroundColor: 'rgba(255, 158, 44, 0.1)',
  },
  {
    id: 'hub',
    image: images.financeHub,
    label: 'Finance Hub',
    backgroundColor: 'rgba(107, 91, 255, 0.1)',
  },
];

const UTILISATION_CARD: InsightCardData = {
  id: 'utilisation',
  title: 'Utilisation !',
  description:
    'Keeping credit utilization below 40% is Good for your score',
  progress: 33,
  progressColor: colors.utilisationGreen,
};

const CREDIT_FACTORS: InsightCardData[] = [
  {
    id: 'payment',
    icon: 'calendar-outline',
    iconColor: colors.factorOrange,
    iconBackground: 'rgba(253, 122, 52, 0.1)',
    title: 'Payment History',
    description:
      'Timely EMI and bill payments improve your score.Missed or late payments can lower it quickly.',
  },
  {
    id: 'credit-util',
    icon: 'card-outline',
    iconColor: colors.payBlue,
    iconBackground: 'rgba(52, 106, 253, 0.1)',
    title: 'Credit Utilisation',
    description:
      'Using over 30% of your credit limit shows high dependency.Keep card usage low for a better score.',
  },
];

export function useHome() {
  const handleNotificationPress = useCallback(() => {}, []);
  const handleQuickAction = useCallback((_id: string) => {}, []);
  const handleAddScore = useCallback(() => {}, []);

  return {
    userName: 'Sarah',
    greeting: 'Your credit in excellent shape!',
    creditScore: 704,
    creditStatus: 'Good',
    creditChange: '+6pts',
    updateDate: '02 Oct 2024',
    chartData: CHART_DATA,
    quickActions: QUICK_ACTIONS,
    utilisationCard: UTILISATION_CARD,
    creditFactors: CREDIT_FACTORS,
    handleNotificationPress,
    handleQuickAction,
    handleAddScore,
  };
}
