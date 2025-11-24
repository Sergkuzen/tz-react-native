import {StyleProp, ViewStyle} from "react-native";

export interface BankCardProps {
  style?: StyleProp<ViewStyle>;
  variant?: 'gold' | 'silver';
  balance: string;
  type: 'virtual' | 'debit';
  numberCard: string;
}