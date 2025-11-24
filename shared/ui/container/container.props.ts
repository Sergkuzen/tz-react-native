import {PropsWithChildren} from "react";
import { StyleProp, ViewStyle } from "react-native";

export interface ContainerProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
}