import {SortNotificationsBarProps} from "./sort-notifications-bar.props";
import {Pressable, StyleSheet, View} from "react-native";
import {Colors, FontSizes, Spacing} from "@/shared/constants/theme";
import {ThemedText} from "@/components/themed-text";
import React, {useState,} from "react";

const sortVariants = [
  { id: 1, sortKey: 'all' },
  { id: 2, sortKey: 'payments' },
  { id: 3, sortKey: 'system' },
  { id: 4, sortKey: 'delivery' },
  { id: 5, sortKey: 'travel' },
]

export function SortNotifications({}: SortNotificationsBarProps) {
  const [activeSort, setActiveSort] = useState('all')

  return (
    <View style={styles.bar}>
      {sortVariants.map(variant => (
        <Pressable style={styles.barItem} onPress={() => setActiveSort(variant.sortKey)} key={variant.id}>
          <ThemedText
            style={[
              styles.barItemText,
              activeSort === variant.sortKey && { color: Colors.brand }
            ]}
          >
            {variant.sortKey}
          </ThemedText>
          {activeSort == variant.sortKey && (
            <View style={styles.barItemActive}></View>
          )}
        </Pressable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    justifyContent: "center",
  },
  barItem: {
    padding: Spacing.md,
  },
  barItemActive: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 2,
    backgroundColor: Colors.brand,
    borderRadius: 2,
  },
  barItemText: {
    textTransform: "capitalize",
    textAlign: "center",
    fontSize: FontSizes.sm,
    color: Colors.secondary,
  },
});