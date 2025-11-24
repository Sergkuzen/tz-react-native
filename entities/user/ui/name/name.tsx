import {ThemedText} from "@/components/themed-text";
import React from "react";
import {StyleSheet} from "react-native";
import {FontWeights} from "@/shared/constants/theme";
import {NameProps} from "./name.props";

export function UserName({ label }: NameProps) {
  return (
    <ThemedText style={styles.name}>{label}</ThemedText>
  )
}

const styles = StyleSheet.create({
  name: {
    fontWeight: FontWeights.medium
  },
})

