import {LinkViewProps} from "./link-view.props";
import {Pressable, StyleSheet, View} from "react-native";
import {Spacing} from "@/shared/constants/theme";
import {useRouter} from "expo-router";

export function LinkView({ to, children, ...rest }: LinkViewProps) {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push(to)}>
      <View {...rest}>{children}</View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.xxl,
    padding: Spacing.lg,
  },
})