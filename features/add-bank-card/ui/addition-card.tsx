import {Pressable, StyleSheet, Text} from "react-native";
import {Colors, Radius, Spacing} from "@/shared/constants/theme";
import {PlusIcon} from "@/shared/icons";
import {ThemedText} from "@/components/themed-text";


export function AdditionCard() {
  return (
    <Pressable style={styles.cardWrapper}>
      <Text style={styles.textWhite}>
        <PlusIcon />
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  textWhite: {
    color: Colors.text,
  },
  cardWrapper: {
    flex: 1,
    backgroundColor: Colors.darkGray,
    height: 'auto',
    justifyContent: "center",
    alignItems: "center",
    borderRadius: Radius.md,
    padding: Spacing.md,
  }
})