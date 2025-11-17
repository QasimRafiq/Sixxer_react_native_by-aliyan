import React from "react";
import { StyleSheet, View, StyleProp, ViewStyle } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { colors } from "../../constants/colors";
import TextField from "../customText/TextField";

interface CustomDropdownProps {
  dropDownData: { label: string; value: string }[];
  placeHolder: string;
  value: string;
  title?: string;
  width?: string | number;
  borderRadius?: number;
  onFocus?: () => void;
  onBlur?: () => void;
  renderItem?: any;
  renderLeftIcon?: any;
  onChange: (item: { label: string; value: string }) => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  dropDownData,
  placeHolder,
  value,
  onFocus,
  onBlur,
  onChange,
  title,
  width = "45%",
  borderRadius = 0,
  renderItem,
  renderLeftIcon,
}) => {
  return (
    <View style={{ width }}>
      {title && (
        <TextField
          text={title}
          color={colors.blackColor}
          fontSize={14}
          fontWeight="400"
          lineHeight={18}
          marginTop={"2%"}
        />
      )}

      <View style={[styles.dropDownContainer, { borderRadius }]}>
        <Dropdown
          renderLeftIcon={renderLeftIcon}
          renderItem={renderItem}
          itemTextStyle={styles.dropdownText}
          placeholderStyle={styles.dropdownPlaceholder}
          selectedTextStyle={styles.dropdownSelectedText}
          data={dropDownData}
          maxHeight={200}
          labelField="label"
          valueField="value"
          placeholder={placeHolder}
          value={value}
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={onChange}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dropDownContainer: {
    borderWidth: 0.5,
    padding: 4,
    // height: 44,
    paddingHorizontal: 8,
    justifyContent: "center",
    backgroundColor: colors.primaryColor,
    borderColor: colors.blackColor,
  },
  dropdownText: {
    fontSize: 14,
    color: colors.blackColor,
  },
  dropdownPlaceholder: {
    fontSize: 14,
    color: colors.blackColor,
  },
  dropdownSelectedText: {
    fontSize: 14,
    color: colors.blackColor,
  },
});

export default CustomDropdown;
