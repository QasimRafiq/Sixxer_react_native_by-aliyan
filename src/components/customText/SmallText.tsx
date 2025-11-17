import React, { FC } from "react";
import TextField from "./TextField";
import { dimensions } from "../../constants/dimenssions";

const SmallText: FC<{ text: string; color?: string }> = ({
  text,
  color = "black",
}) => {
  return (
    <TextField
      text={text}
      fontSize={12}
      fontWeight="normal"
      color={color}
      marginBottom={dimensions.smallMargin}
      marginTop={dimensions.smallMargin}
    />
  );
};

export default SmallText;
