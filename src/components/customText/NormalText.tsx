import React, { FC } from "react";
import TextField from "./TextField";
import { dimensions } from "../../constants/dimenssions";
import { StyleProp, TextStyle } from "react-native";

const NormalText: FC<{
  text: string;
  color?: string;
  marginBottom?: any;
  marginTop?: any;
}> = ({ text, color = "black", marginBottom, marginTop }) => {
  return (
    <TextField
      text={text}
      fontSize={16}
      fontWeight="normal"
      color={color}
      marginBottom={marginBottom ? marginBottom : dimensions.smallMargin}
      marginTop={marginTop ? marginTop : dimensions.smallMargin}
    />
  );
};

export default NormalText;
