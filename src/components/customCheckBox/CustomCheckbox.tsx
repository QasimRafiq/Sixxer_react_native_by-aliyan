import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface CustomCheckboxProps {
  checked: boolean;
  onToggle: () => void;
  label?: string;
  color?: string;
  size?: number;
  labelStyle?: object;
  containerStyle?: object;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  checked,
  onToggle,
  label,
  color = "#007AFF", // Default checkbox color
  size = 24, // Default size for checkbox
  labelStyle,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onToggle}
      style={[styles.container, containerStyle]}
    >
      <View
        style={[
          styles.checkbox,
          {
            backgroundColor: checked ? color : "transparent",
            borderColor: color,
            width: size,
            height: size,
          },
        ]}
      >
        {checked && <Ionicons name="checkmark" size={size - 8} color="white" />}
      </View>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 5,
    marginRight: 8,
  },
  label: {
    fontSize: 16,
  },
});

export default CustomCheckbox;
