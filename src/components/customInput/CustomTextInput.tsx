import React from "react";
import { View, StyleSheet } from "react-native";
import { TextInputProps, TextInput } from "react-native-paper";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";

interface CustomTextInputProps extends TextInputProps {
  inputStyle?: object;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  inputStyle,
  ...props
}) => {
  return (
    <View style={[styles.container, inputStyle]}>
      <TextInput
        {...props}
        style={[styles.input]}
        activeUnderlineColor={colors.blackColor}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primaryColor,
    borderRadius: 5,
    paddingHorizontal: 0,
  },
  input: {
    paddingHorizontal: 0,
    borderBottomWidth: 0.2,
    backgroundColor: colors.primaryColor,
    // height: 50,
    fontSize: 16,
    color: colors.blackColor,
  },
});

export default CustomTextInput;
