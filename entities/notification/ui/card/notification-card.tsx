import {StyleSheet, View, Text} from "react-native";
import {Colors, FontSizes, FontWeights, Radius, Spacing} from "@/shared/constants/theme";
import {Image} from "expo-image";
import {ThemedText} from "@/components/themed-text";
import {EarthIcon, EllipseIcon, SecurityIcon, TransferIcon} from "@/shared/icons";
import {NotificationCardProps} from "./notification-card.props";
import {NotificationTypes} from "@/entities/notification";
import React from "react";
import {capitalize} from "@/shared/utils/text";

const typeImages: Partial<Record<NotificationTypes, React.JSX.Element>> = {
  payments: <TransferIcon />,
  travel: <EarthIcon />,
  security: <SecurityIcon />,
}

export function NotificationCard({ notification }: NotificationCardProps) {
  const svgImage = typeImages[notification.type]
  const isPayments = notification.type == 'payments'

  return (
    <View style={styles.wrapper}>
      {notification.payload?.userImage ? (
        <Image style={styles.image} source={notification.payload.userImage} contentFit="contain" />
      ) : (
        <View style={[styles.image]}>
          {svgImage}
        </View>
      )}
      <View style={styles.content}>
        <ThemedText style={styles.title}>{notification.label}</ThemedText>
        <View>
          {isPayments ? (
            <>
              <Text style={styles.paymentValue}>
                {notification.payload!.amount! < 0 ? '-' : '+'}${Math.abs(notification.payload!.amount!)}
              </Text>
              <View>
                <Text style={styles.textSecondaryColor}>{capitalize(notification.payload!.type!)} {'•• ' + notification.payload!.numberCard!.slice(-4)}</Text>
                <Text style={styles.textSecondaryColor}></Text>
              </View>
            </>
          ) : (
            <Text style={styles.textSecondaryColor}>{notification.text}</Text>
          )}
        </View>
        <Text style={styles.endText}>{notification.date} • {capitalize(notification.type)}</Text>
      </View>
      {!notification.read && (
        <View style={styles.newMessage}><EllipseIcon /></View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    gap: Spacing.md,
    alignItems: "flex-start",
  },
  image: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.darkGray,
    borderRadius: Radius.md,
    height: 42,
    width: 42
  },
  content: {
    flex: 1,
    gap: Spacing.xs,
  },
  newMessage: {
    marginTop: Spacing.sm,
  },
  title: {
    fontSize: FontSizes.sm,
    fontWeight: "medium",
  },
  paymentValue: {
    fontSize: 21,
    fontWeight: FontWeights.semiBold,
    color: Colors.brand
  },
  textSecondaryColor: {
    color: Colors.secondary,
  },
  endText: {
    color: "#616161",
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.regular,
  }
});