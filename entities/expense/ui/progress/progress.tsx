import {StyleSheet, View} from "react-native";
import {Colors, Radius, Spacing} from "@/shared/constants/theme";
import {Col, Grid} from "react-native-easy-grid";
import React from "react";
import {ProgressProps} from "./progress.props";
import {lightenColor} from "@/shared/utils/color";

export function ExpenseProgressBar({}: ProgressProps) {
  return (
    <Grid style={styles.bar}>
      <Col size={6}>
        <View style={[styles.item, styles.step1]}></View>
      </Col>
      <Col size={5}>
        <View style={[styles.item, styles.step2]}></View>
      </Col>
      <Col size={4}>
        <View style={[styles.item, styles.step3]}></View>
      </Col>
      <Col size={3}>
        <View style={[styles.item, styles.step4]}></View>
      </Col>
    </Grid>
  )
}

const styles = StyleSheet.create({
  bar: {
    gap: Spacing.xs,
  },
  item: {
    flex: 1,
    minHeight: 8,
    flexDirection: "row",
    borderRadius: Radius.full,
  },
  step1: {
    backgroundColor: lightenColor(Colors.brand, 0),
  },
  step2: {
    backgroundColor: lightenColor(Colors.brand, 0.2),
  },
  step3: {
    backgroundColor: lightenColor(Colors.brand, 0.4),
  },
  step4: {
    backgroundColor: lightenColor(Colors.brand, 0.6),
  }
})