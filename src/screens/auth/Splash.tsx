import React, { FC, useEffect } from "react";
import {
  Animated,
  Image,
  SafeAreaView,
  StyleSheet,
  Easing,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { commonStyles } from "../../commons/CommonStyle";
import { IMAGES } from "../../assets/images";
import { appRoutes } from "../../constants/routes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setAuthToken } from "../../redux/slices/authSlice";
import { useDispatch } from "react-redux";
// import { useDispatch } from "react-redux";
// import { setAuthToken } from "../../redux/slices/authSlice";

type RootStack = {
  splash: undefined;
};
type componentProps = NativeStackScreenProps<RootStack, "splash"> | any;

const Splash: FC<componentProps> = ({ navigation }) => {
  const dispatch = useDispatch();

  const animation = new Animated.Value(0);
  // functions
  useEffect(() => {
    const smallLogoDuration = 500;
    const fullSizeLogoDuration = 1000;

    const checkLoginAndNavigate = async () => {
      try {
        const token = await AsyncStorage.getItem("authToken");
        dispatch(setAuthToken(token));
        if (token) {
          navigation.replace(appRoutes.bottomTabNav as keyof RootStack);
        } else {
          navigation.replace(appRoutes.login as keyof RootStack);
        }
      } catch (error) {
        console.error("Error checking login status:", error);
      }
    };

    Animated.sequence([
      Animated.timing(animation, {
        toValue: 0.5,
        duration: smallLogoDuration,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(animation, {
        toValue: 1,
        duration: fullSizeLogoDuration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      checkLoginAndNavigate();
    });
  }, [animation, navigation]);

  const logoScale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  return (
    <SafeAreaView
      style={[
        commonStyles.safeAreaContainer,
        { justifyContent: "center", alignItems: "center" },
      ]}
    >
      <Animated.View style={{ transform: [{ scale: logoScale }] }}>
        <Image
          style={[styles.logoImage]}
          source={IMAGES.splash}
          resizeMode="cover"
        />
      </Animated.View>
    </SafeAreaView>
  );
};

export default Splash;

const styles = StyleSheet.create({
  logoImage: {
    width: 300,
    height: 300,
  },
});
