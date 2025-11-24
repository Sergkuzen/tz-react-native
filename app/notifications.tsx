import {ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {SortNotifications} from "@/features/sort-notifications/ui/sort-notifications-bar/sort-notifications-bar";
import {Container} from "@/shared/ui";
import {NotificationCard, Notification} from "@/entities/notification";
import React from "react";
import {Colors, FontSizes, FontWeights, Spacing} from "@/shared/constants/theme";
import {ThemedText} from "@/components/themed-text";

const notificationsList: Notification[] = [
  { id: 1, label: "Received from Anna", text: null, read: false, type: "payments", source: "payments_history", sourceId: 1, date: "17 June 2025, 17:49", payload: { numberCard: "4568458652694385", type: "debit", balance: "4,098.12", amount: 110, userImage: require("@/assets/images/avatars/anna.png") }  },
  { id: 2, label: "See our limited offer!", text: "Would you like to visit new countries? Maybe it’s your time!", read: true, type: "travel", source: "offers", sourceId: 1, date: "16 June 2025, 23:08", payload: null  },
  { id: 3, label: "Sent to •• 2041", text: null, read: true, type: "payments", source: "payments_history", sourceId: 2, date: "16 June 2025, 06:18", payload: { numberCard: "4568458652694385", type: "debit", amount: -14.62, balance: "3,987.5" }  },
  { id: 4, label: "New login into account", text: "You have logged in from a new location:\niOS 26.0.1 · 109.255.84.7 · Spain", read: true, type: "security", source: "security_history", sourceId: 1, date: "24 March 2025, 15:44", payload: null  },
]

export default function NotificationScreen() {
  return (
    <SafeAreaView>
      <View>
        <SortNotifications />
        <View style={styles.hr}></View>
      </View>
      <ScrollView>
        <Container style={{ gap: 0 }}>
          <ThemedText style={styles.label}>Today, 17 June</ThemedText>
          <View style={styles.notificationsList}>
            {notificationsList.slice(0, 1).map(item => (
              <NotificationCard
                notification={item}
                key={item.id}
              />
            ))}
          </View>
          <View style={styles.hr}></View>
        </Container>
        <Container style={{ gap: 0 }}>
          <ThemedText style={styles.label}>Yesterday, 16 June</ThemedText>
          <View style={styles.notificationsList}>
            {notificationsList.slice(1, 3).map(item => (
              <NotificationCard
                notification={item}
                key={item.id}
              />
            ))}
          </View>
          <View style={styles.hr}></View>
        </Container>
        <Container style={{ gap: 0, marginBottom: 100 }}>
          <ThemedText style={styles.label}>24 MARCH, 2025</ThemedText>
          <View style={styles.notificationsList}>
            {notificationsList.slice(-1).map(item => (
              <NotificationCard
                notification={item}
                key={item.id}
              />
            ))}
          </View>
          <View style={styles.hr}></View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  hr: {
    position: "absolute",
    width: '100%',
    left: 0,
    bottom: 0,
    borderStyle: "solid",
    borderBottomWidth: 2,
    borderBottomColor: Colors.darkGray,
    zIndex: -1
  },
  notificationsList: {
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  label: {
    marginBottom: Spacing.lg,
    textTransform: "uppercase",
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semiBold,
    color: Colors.secondary,
  },
});
