import {StyleSheet, View} from "react-native";
import {ProfileIcon} from "@/shared/icons/profile";
import React from "react";
import {Colors, Radius} from "@/shared/constants/theme";
import {AvatarProps} from "./avatar.props";

export function Avatar({}: AvatarProps) {
  return (
    <View style={styles.avatar}>
      <ProfileIcon size={16} />
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: Colors.darkGray,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: Radius.full,
  }
})