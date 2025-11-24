import React from "react";
import {StyleSheet, Text, View} from "react-native";
import {ThemedText} from "@/components/themed-text";
import {ExpenseProgressBar} from "@/entities/expense";
import {Colors, FontSizes, FontWeights, Spacing} from "@/shared/constants/theme";
import {ShowSummaryProps} from "./show-summary.props";

export function ShowSummary({ month, amount }: ShowSummaryProps) {
  return (
    <View>
      <View style={styles.monthlySummary}>
        <ThemedText style={styles.label}>Expenses in <Text style={styles.labelAccent}>{month}</Text></ThemedText>
        <ThemedText style={styles.value}>${amount}</ThemedText>
      </View>
      <ExpenseProgressBar />
    </View>
  )
}

const styles = StyleSheet.create({
  monthlySummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.sm,
    alignItems: "baseline",
    marginBottom: Spacing.md
  },
  label: {
    fontSize: FontSizes["2xl"],
    fontWeight: FontWeights.medium,
  },
  value: {
    color: Colors.secondary,
    fontWeight: FontWeights.regular,
  },
  labelAccent: {
    color: Colors.brand,
  },
})