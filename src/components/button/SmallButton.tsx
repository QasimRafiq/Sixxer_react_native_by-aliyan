import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { colors } from "../../constants/colors";
import NormalText from "../customText/NormalText";

interface SmallButtonProps {
  onPress: () => void;
  title: string;
  style?: ViewStyle; // Accepts styles for the button container
  titleColor?: string; // Optional color for the title text
}

const SmallButton: React.FC<SmallButtonProps> = ({
  onPress,
  title,
  style,
  titleColor,
}) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <NormalText
        text={title}
        color={titleColor ? titleColor : colors.primaryColor}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.secondaryColor,
    paddingHorizontal: 16,
    marginVertical: 8,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle, // Cast as ViewStyle to ensure type safety
});

export default SmallButton;
