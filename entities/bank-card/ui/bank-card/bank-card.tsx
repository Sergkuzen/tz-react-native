import {BankCardProps} from "./bank-card.props";
import {StyleSheet, View, Text, Pressable, ImageBackground} from "react-native";
import {Colors, FontSizes, FontWeights, Radius, Spacing} from "@/shared/constants/theme";
import {ExcludeIcon} from "@/shared/icons";

const cardImages = {
  gold: require("@/assets/images/card-gold.png"),
  silver: require("@/assets/images/card-silver.png"),
}

export function BankCard(props: BankCardProps) {
  const {
    style,
    variant = 'silver',
    type,
    numberCard,
    balance
  } = props
  const colors = {
    gold: { backgroundColor: Colors.brand },
    silver: { backgroundColor: Colors.silver }
  }
  const color = colors[variant as keyof typeof colors]
  const formattedNumberCard = '•• ' + numberCard.slice(-4)

  return (
    <Pressable style={[styles.cardContainer, color, style]}>
      <ImageBackground
        source={cardImages[variant]}
        style={styles.card}
        imageStyle={{ borderRadius: Radius.md }}
        resizeMode="cover"
      >
        <View style={styles.iconContainer}>
          <ExcludeIcon width={32} height={32} />
        </View>
        <View style={styles.mainContent}>
          <Text style={styles.balance}>${balance}</Text>
          <View style={styles.footer}>
            <Text style={styles.footerText}>{type}</Text>
            <Text style={styles.footerText}>{formattedNumberCard}</Text>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    minHeight: 98,
    borderRadius: Radius.md,
    overflow: 'hidden', // важно для borderRadius на iOS
  },
  card: {
    flex: 1, // чтобы растянуться на весь контейнер
    padding: Spacing.md,
    justifyContent: "center",
    gap: Spacing.xs,
  },
  iconContainer: {
    // если нужен верхний отступ для иконки
  },
  mainContent: {
    marginTop: 'auto',
  },
  balance: {
    color: Colors.text,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semiBold,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.xs,
    flexWrap: "wrap",
  },
  footerText: {
    color: Colors.text,
    textTransform: "capitalize",
    fontWeight: FontWeights.regular,
    fontSize: FontSizes.sm,
  },
});