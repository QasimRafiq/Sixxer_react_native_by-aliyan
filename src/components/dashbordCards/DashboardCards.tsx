import { StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import Entypo from "react-native-vector-icons/Entypo";
import TextField from "../customText/TextField";
import { commonStyles } from "../../commons/CommonStyle";

const DashboardCards = ({ cardData }) => {
  // Define card data structure

  return (
    <View style={styles.container}>
      {/* Map over the card data and render each card */}
      {cardData?.map((data, index) => (
        <TouchableOpacity
          onPress={data.onPress}
          key={index}
          style={[
            commonStyles.infoCardContainer,
            { backgroundColor: data.color },
          ]}
        >
          <Entypo name={data.icon} color={colors.blackColor} size={33} />
          <TextField
            text={data.title}
            color={colors.blackColor}
            fontSize={dimensions.mediumFontSize}
            fontWeight={"700"}
            lineHeight={dimensions.mediumLineHeight}
            textAlign="center"
            marginTop={2}
          />
          <TextField
            text={data.subtitle}
            color={colors.blackColor}
            fontSize={dimensions.mediumFontSize}
            fontWeight={"700"}
            lineHeight={dimensions.mediumLineHeight}
            textAlign="center"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default DashboardCards;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: dimensions.mediumMargin,
  },
});
