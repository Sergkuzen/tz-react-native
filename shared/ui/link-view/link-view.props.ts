import {ViewProps} from "react-native";
import { Href } from "expo-router";

export interface LinkViewProps extends ViewProps {
  to: Href;
}