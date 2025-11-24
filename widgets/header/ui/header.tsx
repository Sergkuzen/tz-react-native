import {
  Pressable,
  StyleSheet,
  View
} from "react-native";
import {HeaderProps} from "@/widgets/header/ui/header.props";
import {Container} from "@/shared/ui";
import {FontWeights, Spacing} from "@/shared/constants/theme";
import {ChevronIcon} from "@/shared/icons";
import {ThemedText} from "@/components/themed-text";

export function Header(props: HeaderProps) {
  const {
    navigation,
    title,
    rightContent
  } = props

  return (
    <Container style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <View style={styles.backIcon}>
            <ChevronIcon width={16} height={16} />
          </View>
        </Pressable>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <View>
          {rightContent || false}
        </View>
      </View>
    </Container>
  )
}

const styles = StyleSheet.create({
  container: {
    minHeight: 57,
    gap: 0
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  backIcon: {
    width: 22,
    height: 24,
    alignItems: "flex-end",
    justifyContent: "center",
    transform: "rotate(180deg)",
  },
  title: {
    textAlign: "center",
    fontSize: 21,
    fontWeight: FontWeights.medium,
  },
})