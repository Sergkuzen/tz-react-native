import {ExpenseCardProps} from "./expense-card.props";
import {StyleSheet, View, Text} from "react-native";
import {Colors, Radius, Spacing} from "@/shared/constants/theme";
import {Image} from "expo-image";
import {EllipseIcon} from "@/shared/icons";

export function ExpenseCard({ expense }: ExpenseCardProps) {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={expense.image} contentFit="contain" />
      <View style={styles.wrapperTextContent}>
        <View style={styles.directionContent}>
          <Text style={styles.textColor}>{expense.label}</Text>
          <Text style={styles.textColor}>${expense.amount}</Text>
        </View>
        <View style={styles.directionContent}>
          <View style={styles.typeWrapper}>
            <View><EllipseIcon /></View>
            <Text style={styles.textSecondaryColor}>{expense.type}</Text>
          </View>
          <Text style={styles.textSecondaryColor}>{expense.date}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: Spacing.md,
    alignItems: "center",
    backgroundColor: Colors.darkGray,
    borderRadius: Radius.md,
    minHeight: 70,
    padding: Spacing.lg,
  },
  image: {
    justifyContent: "center",
    alignItems: "center",
    width: 36,
    height: 36,
    borderRadius: Radius.md,
  },
  wrapperTextContent: {
    flex: 1,
    gap: Spacing.xs
  },
  directionContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: Spacing.sm,
  },
  textColor: {
    color: Colors.text,
  },
  textSecondaryColor: {
    color: Colors.secondary,
  },
  typeWrapper: {
    flexDirection: "row",
    gap: Spacing.sm,
    alignItems: "center",
  },
})