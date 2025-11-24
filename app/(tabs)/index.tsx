import React from "react";
import {StyleSheet, View} from "react-native";
import {ThemedText} from "@/components/themed-text";
import {Container, LinkView} from "@/shared/ui";
import {FontSizes, FontWeights, Spacing} from "@/shared/constants/theme";
import {
  ChevronIcon,
  EarthIcon,
  GiftIcon,
  NotificationIcon,
  QrIcon,
  SupportIcon,
  TransferCartIcon
} from "@/shared/icons";
import {Avatar, UserName} from "@/entities/user";
import {BankCard} from "@/entities/bank-card";
import { Col, Grid } from "react-native-easy-grid";
import {Expense, ExpenseCard} from "@/entities/expense";
import {ShowSummary} from "@/widgets/expenses";
import {AdditionCard} from "@/features/add-bank-card";
import {SafeAreaView} from "react-native-safe-area-context";

const expensesList: Expense[] = [
  { id: 1, label: "Matthew Billson", image: require("@/assets/images/avatars/human.png"), type: "Money Transfer", amount: "56.19", date: "Jun 9, 12:08" },
  { id: 2, label: "Starbucks", image: require("@/assets/images/avatars/starbucks.png"), type: "Food", amount: "122.47", date: "Jun 8, 19:21" },
  { id: 3, label: "Netflix", image: require("@/assets/images/avatars/netflix.png"), type: "Entertainment", amount: "13.17", date: "Jun 8, 08:53" }
]

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <Container>
        <View style={styles.top}>
          <View style={styles.topLeftContent}>
            <Avatar />
            <View style={styles.wrapperUserName}>
              <UserName label="Charlotte" />
              <ThemedText style={styles.chevronIcon}>
                <ChevronIcon />
              </ThemedText>
            </View>
          </View>
          <View style={styles.topRightContent}>
            <LinkView to="/notifications"><NotificationIcon size={20} /></LinkView>
            <QrIcon size={20} />
          </View>
        </View>
        <View style={styles.menu}>
          <LinkView to="/" style={styles.menuItem}>
            <EarthIcon />
            <ThemedText style={styles.menuItemText}>Travel</ThemedText>
          </LinkView>
          <LinkView to="/" style={styles.menuItem}>
            <TransferCartIcon />
            <ThemedText style={styles.menuItemText}>Delivery</ThemedText>
          </LinkView>
          <LinkView to="/" style={styles.menuItem}>
            <GiftIcon />
            <ThemedText style={styles.menuItemText}>Bonuses</ThemedText>
          </LinkView>
          <LinkView to="/" style={styles.menuItem}>
            <SupportIcon />
            <ThemedText style={styles.menuItemText}>Support</ThemedText>
          </LinkView>
        </View>
        <View style={styles.details}>
          <Grid style={styles.bankCards}>
            <Col size={3}>
              <BankCard type="debit" variant="gold" balance="4,098.12" numberCard="2202250563254385"/>
            </Col>
            <Col size={3}>
              <BankCard type="virtual" balance="14.71" numberCard="2202250563259081" />
            </Col>
            <Col size={1}>
              <AdditionCard />
            </Col>
          </Grid>
        </View>
        <ShowSummary month="June" amount="5,091" />
        <View>
          <ThemedText style={styles.mbSm}>Today</ThemedText>
          <View style={styles.expensesCardList}>
            {expensesList.slice(0, 1).map((item, index) => (
              <ExpenseCard expense={item} key={item.id} />
            ))}
          </View>
        </View>
        <View>
          <ThemedText style={styles.mbSm}>Yesterday</ThemedText>
          <View style={styles.expensesCardList}>
            {expensesList.slice(-2).map((item, index) => (
              <ExpenseCard expense={item} key={item.id} />
            ))}
          </View>
        </View>
      </Container>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  topRightContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  topLeftContent: {
    flexDirection: "row",
    gap: Spacing.md,
    alignItems: "center",
  },
  wrapperUserName: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  chevronIcon: {
    marginTop: 2
  },
  menu: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: Spacing.sm,
  },
  menuItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: Spacing.xs,
  },
  menuItemText: {
    textAlign: "center",
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium
  },
  details: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  bankCards: {
    gap: Spacing.sm,
  },
  expensesCardList: {
    gap: Spacing.xs,
  },
  mbSm: {
    marginBottom: Spacing.sm,
  }
})