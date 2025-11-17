import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { TextInput } from "react-native-paper";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { appRoutes } from "../../constants/routes";
import FilledButton from "../../components/button/FilledButton";
import { stings } from "../../constants/stings";
import { IMAGES } from "../../assets/images";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import TextField from "../../components/customText/TextField";
import { showMessage } from "react-native-flash-message";
import LoadingModal from "../../components/loaderModal/LoaderModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginService } from "../../services/authServices";
import { commonStyles } from "../../commons/CommonStyle";
import { useDispatch } from "react-redux";
import { setAuthToken } from "../../redux/slices/authSlice";
import { Formik } from "formik";
import * as Yup from "yup";
import CustomTextInput from "../../components/customInput/CustomTextInput";

const Login = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  // functions
  const toggleSecurePassword = () => setShowPassword(!showPassword);

  const handleLogin = async (values: any) => {
    try {
      setIsLoading(true);
      const payload = { email: values.email, password: values.password };
      const response = await loginService(payload, navigation);
      if (response?.payload?.token) {
        await AsyncStorage.setItem("authToken", response?.payload?.token);
        dispatch(setAuthToken(response?.payload?.token));
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: appRoutes.bottomTabNav }],
          })
        );
        showMessage({
          message: "Login Successfully",
          type: "success",
        });
      }
    } catch (error: any) {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Formik
      initialValues={{ email: "qasimrafique368@gmail.com", password: "123456" }}
      validationSchema={Yup.object({
        email: Yup.string()
          .email("Please provide a valid email")
          .required("Email is required"),
        password: Yup.string()
          .min(6, "Password must be at least 6 characters")
          .required("Password is required"),
      })}
      onSubmit={(values) => handleLogin(values)}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => (
        <SafeAreaView style={commonStyles.safeAreaContainer}>
          <KeyboardAwareScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.headerPartCont}>
              <View style={styles.splashContainer}>
                <Image
                  style={styles.logoImage}
                  source={IMAGES.whiteLog}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={styles.whitePart}></View>
            <View style={styles.cardCont}>
              <TextField
                text={stings.get_started}
                color={colors.blackColor}
                fontSize={20}
                fontWeight="600"
                alignSelf="center"
                marginBottom={6}
              />
              <View style={styles.inputContainer}>
                <CustomTextInput
                  value={values.email}
                  onChangeText={handleChange("email")}
                  label={"Email"}
                  onBlur={handleBlur("email")}
                />
                {touched.email && errors.email && (
                  <TextField text={errors.email} color={colors.redError} />
                )}

                <CustomTextInput
                  label="Password"
                  value={values.password}
                  onChangeText={handleChange("password")}
                  onBlur={handleBlur("password")}
                  secureTextEntry={showPassword}
                  right={
                    <TextInput.Icon
                      icon={!showPassword ? "eye" : "eye-off"}
                      onPress={toggleSecurePassword}
                    />
                  }
                />
                {touched.password && errors.password && (
                  <TextField text={errors.password} color={colors.redError} />
                )}
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate(appRoutes.forgetPassword)}
              >
                <TextField
                  text={stings.forget_password}
                  color={colors.secondaryColor}
                  fontSize={dimensions.mediumFontSize}
                  fontWeight="500"
                  alignSelf="flex-end"
                  textDecorationLine="underline"
                />
              </TouchableOpacity>
              {/* <View style={styles.buttonContainer}> */}
              <FilledButton title="Log In" onPress={handleSubmit} />
              {/* </View> */}
              <View style={styles.signupContainer}>
                <TextField
                  text={stings.not_have_an_account}
                  color={colors.blackColor}
                  fontSize={dimensions.mediumFontSize}
                  fontWeight="700"
                />
                <TouchableOpacity
                  onPress={() => navigation.navigate(appRoutes.signUp)}
                >
                  <TextField
                    text={stings.register_now}
                    color={colors.secondaryColor}
                    fontSize={dimensions.mediumFontSize}
                    fontWeight="700"
                    textDecorationLine="underline"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
          <LoadingModal loadinModal={isLoading} />
        </SafeAreaView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryColor,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerPartCont: {
    flex: 0.5,
    backgroundColor: colors.secondaryColor,
    justifyContent: "center",
    alignItems: "center",
  },
  whitePart: {
    flex: 0.5,
  },
  splashContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    bottom: "30%",
  },
  logoImage: {
    width: 130,
    height: 130,
    marginRight: 10,
  },

  cardCont: {
    shadowColor: colors.blackColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: colors.primaryColor,
    borderRadius: 6,
    padding: 20,
    position: "absolute",
    top: "30%",
    width: "92%",
    alignSelf: "center",
  },

  inputContainer: {
    justifyContent: "center",
    marginBottom: 10,
  },

  buttonContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
});

export default Login;
