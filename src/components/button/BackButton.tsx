import React, {FC} from 'react';

import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../constants/colors';

type componentProps = {
  backIconColor?: any;
  marginTop?: any;
  padding?: any;
  marginLeft?: any;
};
const BackButton: FC<componentProps> = props => {
  const navigation = useNavigation();

  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }}
        style={[
          styles.button,
          {
            marginTop: props.marginTop ? props.marginTop : 16,
            marginLeft: props.marginLeft ? props.marginLeft : 16,
            padding: props.padding ? props.padding : 8,
          },
        ]}>
        <Ionicons
          name="arrow-back"
          color={props.backIconColor ? props.backIconColor : colors.whiteColor}
          size={26}
        />
      </TouchableOpacity>
    </View>
  );
};

export default BackButton;

export const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderColor: colors.blackColor,
  },
});
