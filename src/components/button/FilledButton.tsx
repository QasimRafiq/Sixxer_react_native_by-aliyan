import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {colors} from '../../constants/colors';
import TextField from '../customText/TextField';

type FilledButtonProps = {
  title?: string;
  buttonWidth?: any;
  onPress?: () => void;
  buttonColor?: string;
  textColor?: string;
  marginVertical?: any;
  paddingHorizontal?: any;
  paddingVertical?: any;
  titleSize?: any;
  titleWeight?: any;
  lineHeight?: any;
  marginTop?: any;
  marginLeft?: any;
  buttonAlign?: any;
  disabled?: boolean; // New prop for disabling button
};

const FilledButton: React.FC<FilledButtonProps> = ({
  title,
  marginLeft,
  buttonWidth,
  onPress,
  marginVertical,
  paddingVertical,
  paddingHorizontal,
  titleSize,
  titleWeight,
  lineHeight,
  marginTop,
  buttonColor = colors.secondaryColor,
  textColor = colors.primaryColor,
  disabled = false, // Default value is false
  buttonAlign
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: disabled ? colors.disableButtonColor : buttonColor,
          width: buttonWidth ? buttonWidth : '100%',
          marginVertical: marginVertical ? marginVertical : '10%',
          alignSelf: buttonAlign ? buttonAlign : 'center',
          paddingHorizontal: paddingHorizontal ? paddingHorizontal : 20,
          paddingVertical: paddingVertical ? paddingVertical : 12,
          marginTop: marginTop ? marginTop : undefined,
          marginLeft: marginLeft ? marginLeft : undefined,
          opacity: disabled ? 0.5 : 1, // Change opacity when disabled
        },
      ]}
      onPress={disabled ? undefined : onPress} // Disable onPress when disabled
      disabled={disabled} // Set disabled property of TouchableOpacity
    >
      <TextField
        text={title}
        color={textColor ? textColor : colors.primaryColor}
        fontSize={titleSize ? titleSize : 18}
        fontWeight={titleWeight ? titleWeight : '500'}
        lineHeight={lineHeight ? lineHeight : 27}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    // alignSelf: 'center',
  },
});

export default FilledButton;
