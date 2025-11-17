import { StyleSheet } from "react-native";
import { colors } from "../constants/colors";
import { dimensions } from "../constants/dimenssions";

export const commonStyles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: colors.primaryColor,
  },
  componentViewContainer: {
    padding: dimensions.mediumPadding,
    flex: 1,
  },

  horizontalLine: {
    height: 0.5,
    backgroundColor: colors.blackColor,
  },
  commonCard: {
    backgroundColor: colors.primaryColor,
    borderRadius: 12,
    marginBottom: dimensions.mediumMargin,
    borderWidth: 0.5,
    borderColor: colors.lightGrayColor,
    justifyContent: "center",
    padding: dimensions.mediumPadding,
    width: "100%",
  },
  profileImage: {
    height: 100,
    width: 100,
    borderRadius: 50,
  },
  emptyTableContainer: {
    backgroundColor: colors.primaryColor,
    elevation: 2,
    shadowColor: colors.blackColor,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 10,
    alignItems: "center",
    paddingVertical: 20,
  },
  infoCardContainer: {
    padding: dimensions.mediumPadding,
    borderRadius: dimensions.smallBorderRadius,
    width: "48%", // Adjust the width as needed
    justifyContent: "center",
    alignItems: "center",
    marginBottom: dimensions.mediumMargin,

    // Shadow for iOS
    shadowColor: colors.blackColor, // Shadow color
    shadowOpacity: 0.1, // Shadow opacity
    shadowRadius: 5, // Blur radius for the shadow
    shadowOffset: { width: 0, height: 2 }, // Horizontal and vertical shadow offset

    // Shadow for Android
    elevation: 5, // Elevation adds shadow on Android devices

    // Optional: border to separate card (commented out in your example)
    // borderWidth: 0.5,
  },
});
