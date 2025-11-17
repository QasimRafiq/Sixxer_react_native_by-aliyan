import { StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import Entypo from "react-native-vector-icons/Entypo";
import TextField from "../customText/TextField";

const OrderCards = ({ orderData }) => {
  // Define card data structure

  return (
    <View style={styles.container}>
      {/* Map over the card data and render each card */}
      {cardData.map((data, index) => (
        <View
          key={index}
          style={[styles.cardContainer, { backgroundColor: data.color }]}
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

export default OrderCards;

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
    width: "48%", // Adjust the width as needed
    justifyContent: "center",
    alignItems: "center",
    marginBottom: dimensions.mediumMargin,
  },
});
