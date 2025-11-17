import { StyleSheet, View } from "react-native";
import React from "react";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import Entypo from "react-native-vector-icons/Entypo";
import TextField from "../customText/TextField";
import { commonStyles } from "../../commons/CommonStyle";

interface CardData {
  color: string;
  icon: string;
  title: string;
  subtitle: string;
}

interface CustomCardsProps {
  cardsData: CardData[];
}

const CustomCards: React.FC<CustomCardsProps> = ({ cardsData }) => {
  const isOdd = cardsData.length % 2 !== 0;

  return (
    <View style={styles.container}>
      {cardsData?.map((data, index) => (
        <View
          key={index}
          style={[
            commonStyles.infoCardContainer,
            { backgroundColor: data.color },
            isOdd && index === cardsData.length - 1 && styles.fullWidthCard,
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
            color={colors.secondaryColor}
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

export default CustomCards;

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
    width: "48%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: dimensions.mediumMargin,
    borderWidth: 0.5,
  },
  fullWidthCard: {
    width: "100%",
  },
});
