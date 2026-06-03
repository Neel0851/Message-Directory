import { Category } from '../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Messages: { category: Category };
};

export type MessagesProps = NativeStackScreenProps<RootStackParamList, 'Messages'>;
