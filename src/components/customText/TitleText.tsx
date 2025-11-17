import React, { FC } from "react";
import TextField from "./TextField"; // Import your existing TextField component
import { dimensions } from "../../constants/dimenssions";

const TitleText: FC<{ text: string; color?: string }> = ({
  text,
  color = "black",
}) => {
  return (
    <TextField
      text={text}
      fontSize={20}
      fontWeight="bold"
      color={color}
      marginBottom={dimensions.smallMargin}
      // marginTop={dimensions.smallMargin}
    />
  );
};

export default TitleText;
