import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../constants/colors";
import TextField from "../customText/TextField";

const CustomHeader = ({ title, showBackButton = true, rightIcons = [] }) => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.headerContainer}>
      {showBackButton && (
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Ionicons
            name="arrow-back-outline"
            size={24}
            color={colors.blackColor}
          />
        </TouchableOpacity>
      )}
      <TextField
        text={title}
        color={colors.blackColor}
        fontSize={20}
        fontWeight="600"
        alignSelf="center"
        marginRight={"10%"}
      />

      <View style={styles.headerIcons}>
        {rightIcons.map((icon, index) => (
          <TouchableOpacity
            key={index}
            onPress={icon.onPress}
            style={styles.iconButton}
          >
            <Ionicons name={icon.name} size={24} color={colors.blackColor} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.primaryColor,
    borderBottomWidth: 0.5,
    borderColor: colors.grayColor,
  },
  backButton: {
    paddingRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    marginLeft: 16,
  },
});

export default CustomHeader;
