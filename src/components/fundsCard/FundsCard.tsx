import { StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import Entypo from "react-native-vector-icons/Entypo";
import TextField from "../customText/TextField";

const FundsCards = ({ orderData }) => {
  // Define card data structure
  const cardData = [
    {
      title: "Transactions",
      subtitle: "22",
      icon: "progress-full",
      color: colors.darkGray,
    },
    {
      title: "Available\nFunds",
      subtitle: "$72.11",
      icon: "wallet",
      color: colors.secondaryColor,
    },
    {
      title: "Total\nAdded",
      subtitle: "$812.22",
      icon: "check",
      color: colors.secondaryColor,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Map over the card data and render each card */}
      {cardData.map((data, index) => (
        <View
          key={index}
          style={[
            styles.cardContainer,
            { backgroundColor: data.color },
            index === 2 && styles.fullWidthCard, // Apply full width to the third card
          ]}
        >
          <Entypo name={data.icon} color={colors.primaryColor} size={33} />
          <TextField
            text={data.title}
            color={colors.primaryColor}
            fontSize={dimensions.mediumFontSize}
            fontWeight={"700"}
            lineHeight={dimensions.mediumLineHeight}
            textAlign="center"
            marginTop={2}
          />
          <TextField
            text={data.subtitle}
            color={colors.primaryColor}
            fontSize={dimensions.mediumFontSize}
            fontWeight={"700"}
            lineHeight={dimensions.mediumLineHeight}
            textAlign="center"
          />
        </View>
      ))}
    </View>
  );
};

export default FundsCards;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: dimensions.mediumMargin,
  },
  cardContainer: {
    padding: dimensions.mediumPadding,
    borderRadius: dimensions.smallBorderRadius,
    width: "48%", // Default width
    justifyContent: "center",
    alignItems: "center",
    marginBottom: dimensions.mediumMargin,
  },
  fullWidthCard: {
    width: "100%", // Full width for the third card
  },
});
