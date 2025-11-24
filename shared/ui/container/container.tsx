import {StyleSheet, View} from "react-native";
import {Spacing} from "@/shared/constants/theme";
import {ContainerProps} from "./container.props";

export function Container({ children, style }: ContainerProps) {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.xxl,
    padding: Spacing.lg,
  },
})