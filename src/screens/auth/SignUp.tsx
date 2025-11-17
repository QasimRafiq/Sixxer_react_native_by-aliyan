// import React, { useState } from "react";
// import {
//   View,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   Image,
//   Dimensions,
//   ScrollView,
// } from "react-native";
// import { commonStyles } from "../../commons/CommonStyle";
// import { colors } from "../../constants/colors";
// import TextField from "../../components/customText/TextField";
// import { TextInput } from "react-native-paper";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import { appRoutes } from "../../constants/routes";
// import { showMessage } from "react-native-flash-message";
// import MaterialIcons from "react-native-vector-icons/MaterialIcons";
// import FilledButton from "../../components/button/FilledButton";
// import { stings } from "../../constants/stings";
// import { IMAGES } from "../../assets/images";
// import { dimensions } from "../../constants/dimenssions";
// import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
// import { emailRegx } from "../../constants/dummyData";
// import LoadingModal from "../../components/loaderModal/LoaderModal";
// import { registerService } from "../../services/authServices";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { Formik } from "formik";
// import * as Yup from "yup";

// const { width, height } = Dimensions.get("window");

// const SignUp = () => {
//   const navigation = useNavigation<any>();
//   const routes = useRoute<any>();
//   // states
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(true);
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [showConfirmPassword, setShowConfirmPassword] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);
//   // functions

//   const toggleSecurePassword = () => {
//     setShowPassword(!showPassword);
//   };

//   const toggleSecureConfirmPassword = () => {
//     setShowConfirmPassword(!showConfirmPassword);
//   };

//   const validator = () => {
//     if (!name) {
//       showMessage({
//         message: "Enter name",
//         type: "warning",
//       });
//     } else if (!email) {
//       showMessage({
//         message: "Enter email",
//         type: "warning",
//       });
//     } else if (!emailRegx.test(email)) {
//       showMessage({
//         message: "Please enter a valid email",
//         type: "warning",
//       });
//     } else if (!password) {
//       showMessage({
//         message: "Enter password",
//         type: "warning",
//       });
//     } else if (!confirmPassword) {
//       showMessage({
//         message: "Enter confirm password",
//         type: "warning",
//       });
//     } else if (password != confirmPassword) {
//       showMessage({
//         message: "Passwords not match",
//         type: "warning",
//       });
//     }
//     // else if (password.length < 8) {
//     //   showMessage({
//     //     message: "Password length must be greater then 8 characters",
//     //     type: "warning",
//     //   });
//     // }
//     else {
//       handleRegister();
//     }
//   };
//   ///
//   const handleRegister = async (values: any) => {
//     // navigation.navigate(appRoutes.emailVerify);
//     // return;
//     try {
//       const payload = {
//         name,
//         email,
//         password,
//       };
//       setIsLoading(true);
//       const response = await registerService(payload);
//       if (response?.payload?.token) {
//         await AsyncStorage.setItem("authToken", response?.payload?.token);
//         navigation.navigate(appRoutes.emailVerify, { email });
//         // navigation.dispatch(
//         //   CommonActions.reset({
//         //     index: 0,
//         //     routes: [{ name: appRoutes.dashboard }],
//         //   })
//         // );
//         showMessage({
//           message: response?.metadata?.message,
//           type: "success",
//         });
//       }
//     } catch (error: any) {
//       if (error.response.data.email) {
//         showMessage({
//           message: error?.response?.data?.email,
//           type: "warning",
//         });
//       } else {
//         showMessage({
//           message: "Something went wrong",
//           type: "warning",
//         });
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <Formik
//       initialValues={{
//         name: " ",
//         email: "",
//         password: "",
//         confirmPassword: "",
//       }}
//       validationSchema={Yup.object({
//         name: Yup.string()
//         .required("name is required"),
//         email: Yup.string()
//           .email("Please provide a valid email")
//           .required("Email is required"),
//         password: Yup.string()
//           .min(6, "Password must be at least 6 characters")
//           .required("Password is required"),
//       })}
//       onSubmit={(values) => handleRegister(values)}
//     >
//       {({
//         handleChange,
//         handleBlur,
//         handleSubmit,
//         values,
//         errors,
//         touched,
//       }) => (
//         <SafeAreaView style={commonStyles.safeAreaContainer}>
//           <KeyboardAwareScrollView
//             contentContainerStyle={{ flexGrow: 1 }}
//             keyboardShouldPersistTaps="never"
//           >
//             <View style={styles.container}>
//               <View style={styles.brownPartCont}>
//                 <TouchableOpacity
//                   style={styles.arrowButton}
//                   onPress={() => navigation.goBack()}
//                 >
//                   <MaterialIcons
//                     name="arrow-back-ios"
//                     color={colors.primaryColor}
//                     size={22}
//                   />
//                 </TouchableOpacity>
//                 <View style={styles.splashContainer}>
//                   <Image
//                     style={styles.logoImage}
//                     source={IMAGES.whiteLog}
//                     resizeMode="contain"
//                   />
//                 </View>
//               </View>
//               <View style={styles.whitePart}></View>

//               <View style={styles.cardCont}>
//                 <ScrollView>
//                   <TextField
//                     text={`${stings.shape_your_new_account}`}
//                     color={colors.blackColor}
//                     alignSelf="center"
//                     textAlign="center"
//                     fontSize={dimensions.mediumFontSize}
//                     fontWeight="600"
//                     lineHeight={24}
//                     marginTop={10}
//                     marginBottom={8}
//                   />
//                   <View style={{ paddingBottom: "10%" }}>
//                     <TextInput
//                       style={styles.input}
//                       label="Name"
//                       value={name}
//                       onChangeText={(text) => setName(text)}
//                     />
//                     <TextInput
//                       style={styles.input}
//                       label="Email"
//                       value={email}
//                       onChangeText={(text) => setEmail(text)}
//                     />
//                     <TextInput
//                       style={styles.input}
//                       label="Password"
//                       value={password}
//                       onChangeText={(text) => setPassword(text)}
//                       secureTextEntry={showPassword}
//                       right={
//                         <TextInput.Icon
//                           icon={!showPassword ? "eye" : "eye-off"}
//                           onPress={toggleSecurePassword}
//                         />
//                       }
//                     />
//                     <TextInput
//                       style={styles.input}
//                       label="Confirm Password"
//                       value={confirmPassword}
//                       onChangeText={(text) => setConfirmPassword(text)}
//                       secureTextEntry={showConfirmPassword}
//                       right={
//                         <TextInput.Icon
//                           icon={!showConfirmPassword ? "eye" : "eye-off"}
//                           onPress={toggleSecureConfirmPassword}
//                         />
//                       }
//                     />
//                   </View>
//                 </ScrollView>
//               </View>
//             </View>
//           </KeyboardAwareScrollView>
//           <View style={styles.bottomButtonContainer}>
//             <FilledButton
//               onPress={validator}
//               buttonColor={colors.secondaryColor}
//               title={"SIGN UP"}
//               buttonWidth={"70%"}
//               lineHeight={20}
//             />
//           </View>
//           <View style={styles.bottomTextContainer}>
//             <TextField
//               text={stings.already_have_an_account}
//               color={colors.blackColor}
//               alignSelf={"center"}
//               fontSize={dimensions.mediumFontSize}
//               fontWeight="700"
//               lineHeight={24}
//             />
//             <TouchableOpacity
//               onPress={() => navigation.navigate(appRoutes.login)}
//             >
//               <TextField
//                 text={stings.sing_in}
//                 color={colors.blue}
//                 alignSelf={"center"}
//                 fontSize={dimensions.mediumFontSize}
//                 fontWeight="700"
//                 lineHeight={24}
//                 textDecorationLine="underline"
//               />
//             </TouchableOpacity>
//           </View>
//           <LoadingModal loadinModal={isLoading} />
//         </SafeAreaView>
//       )}
//     </Formik>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   brownPartCont: {
//     flex: 0.5,
//     backgroundColor: colors.secondaryColor,
//   },
//   whitePart: {
//     flex: 0.5,
//     backgroundColor: colors.primaryColor,
//   },
//   splashContainer: {
//     flexDirection: "row",
//     paddingHorizontal: 14,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   logoImage: {
//     width: width * 0.35,
//     height: height * 0.15,
//   },
//   cardCont: {
//     shadowColor: colors.blackColor,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//     backgroundColor: colors.primaryColor,
//     borderRadius: 6,
//     padding: 10,
//     position: "absolute",
//     bottom: "12%",
//     width: "92%",
//     alignSelf: "center",
//     // height: "69%",
//   },
//   button: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     borderWidth: 0.5,
//     borderColor: "black",
//     paddingVertical: 10,
//     backgroundColor: colors.primaryColor,
//   },
//   userType: {
//     backgroundColor: colors.secondaryColor,
//   },
//   input: {
//     backgroundColor: colors.primaryColor,
//     marginVertical: 4,
//     paddingHorizontal: 0,
//   },
//   arrowButton: {
//     width: "15%",
//     zIndex: 1,
//     left: 20,
//     top: 20,
//   },
//   bottomButtonContainer: {
//     bottom: "2%",
//     width: "100%",
//     alignItems: "center",
//   },
//   bottomTextContainer: {
//     flexDirection: "row",
//     alignSelf: "center",
//     bottom: "3%",
//     position: "absolute",
//   },
// });

// export default SignUp;

import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";
import { commonStyles } from "../../commons/CommonStyle";
import { colors } from "../../constants/colors";
import TextField from "../../components/customText/TextField";
import CustomTextInput from "../../components/customInput/CustomTextInput"; // Use your Custom Input component here
import { useNavigation } from "@react-navigation/native";
import { appRoutes } from "../../constants/routes";
import { showMessage } from "react-native-flash-message";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FilledButton from "../../components/button/FilledButton";
import { stings } from "../../constants/stings";
import { IMAGES } from "../../assets/images";
import { dimensions } from "../../constants/dimenssions";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LoadingModal from "../../components/loaderModal/LoaderModal";
import { registerService } from "../../services/authServices";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TextInput } from "react-native-paper";
import { Formik } from "formik";
import * as Yup from "yup";

const { width, height } = Dimensions.get("window");

const SignUp = () => {
  const navigation = useNavigation<any>();
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const toggleSecurePassword = () => setShowPassword(!showPassword);
  const toggleSecureConfirmPassword = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const handleRegister = async (values: any) => {
    try {
      const payload = {
        name: values.name,
        email: values.email,
        password: values.password,
      };
      setIsLoading(true);
      const response = await registerService(payload);
      if (response?.payload?.token) {
        await AsyncStorage.setItem("authToken", response?.payload?.token);
        navigation.navigate(appRoutes.emailVerify, { email: values.email });
        showMessage({
          message: response?.metadata?.message,
          type: "success",
        });
      }
    } catch (error: any) {
      if (error.response.data.email) {
        showMessage({
          message: error?.response?.data?.email,
          type: "warning",
        });
      } else {
        showMessage({
          message: "Something went wrong",
          type: "warning",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      }}
      validationSchema={Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string()
          .email("Please provide a valid email")
          .required("Email is required"),
        password: Yup.string()
          .min(6, "Password must be at least 6 characters")
          .required("Password is required"),
        confirmPassword: Yup.string()
          .oneOf([Yup.ref("password"), null], "Passwords must match")
          .required("Confirm password is required"),
      })}
      onSubmit={(values) => handleRegister(values)}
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
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="never"
          >
            <View style={styles.container}>
              <View style={styles.brownPartCont}>
                <TouchableOpacity
                  style={styles.arrowButton}
                  onPress={() => navigation.goBack()}
                >
                  <MaterialIcons
                    name="arrow-back-ios"
                    color={colors.primaryColor}
                    size={22}
                  />
                </TouchableOpacity>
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
                <ScrollView>
                  <TextField
                    text={`${stings.shape_your_new_account}`}
                    color={colors.blackColor}
                    alignSelf="center"
                    textAlign="center"
                    fontSize={dimensions.mediumFontSize}
                    fontWeight="600"
                    lineHeight={24}
                    marginTop={10}
                    marginBottom={8}
                  />

                  <View style={{ paddingBottom: "10%" }}>
                    {/* Name Input */}
                    <CustomTextInput
                      value={values.name}
                      onChangeText={handleChange("name")}
                      label={"Name"}
                      onBlur={handleBlur("name")}
                    />
                    {touched.name && errors.name && (
                      <TextField text={errors.name} color={colors.redError} />
                    )}

                    {/* Email Input */}
                    <CustomTextInput
                      value={values.email}
                      onChangeText={handleChange("email")}
                      label={"Email"}
                      onBlur={handleBlur("email")}
                    />
                    {touched.email && errors.email && (
                      <TextField text={errors.email} color={colors.redError} />
                    )}

                    {/* Password Input */}
                    <CustomTextInput
                      value={values.password}
                      onChangeText={handleChange("password")}
                      label={"Password"}
                      secureTextEntry={showPassword}
                      right={
                        <TextInput.Icon
                          icon={!showPassword ? "eye" : "eye-off"}
                          onPress={toggleSecurePassword}
                        />
                      }
                      onBlur={handleBlur("password")}
                    />
                    {touched.password && errors.password && (
                      <TextField
                        text={errors.password}
                        color={colors.redError}
                      />
                    )}

                    {/* Confirm Password Input */}
                    <CustomTextInput
                      value={values.confirmPassword}
                      onChangeText={handleChange("confirmPassword")}
                      label={"Confirm Password"}
                      secureTextEntry={showConfirmPassword}
                      right={
                        <TextInput.Icon
                          icon={!showConfirmPassword ? "eye" : "eye-off"}
                          onPress={toggleSecureConfirmPassword}
                        />
                      }
                      onBlur={handleBlur("confirmPassword")}
                    />
                    {touched.confirmPassword && errors.confirmPassword && (
                      <TextField
                        text={errors.confirmPassword}
                        color={colors.redError}
                      />
                    )}
                  </View>
                </ScrollView>
              </View>
            </View>
          </KeyboardAwareScrollView>

          <View style={styles.bottomButtonContainer}>
            <FilledButton
              onPress={handleSubmit}
              buttonColor={colors.secondaryColor}
              title={"SIGN UP"}
              buttonWidth={"70%"}
              lineHeight={20}
            />
          </View>

          <View style={styles.bottomTextContainer}>
            <TextField
              text={stings.already_have_an_account}
              color={colors.blackColor}
              alignSelf={"center"}
              fontSize={dimensions.mediumFontSize}
              fontWeight="700"
              lineHeight={24}
            />
            <TouchableOpacity
              onPress={() => navigation.navigate(appRoutes.login)}
            >
              <TextField
                text={stings.sing_in}
                color={colors.blue}
                alignSelf={"center"}
                fontSize={dimensions.mediumFontSize}
                fontWeight="700"
                lineHeight={24}
                textDecorationLine="underline"
              />
            </TouchableOpacity>
          </View>

          <LoadingModal loadinModal={isLoading} />
        </SafeAreaView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  brownPartCont: {
    flex: 0.5,
    backgroundColor: colors.secondaryColor,
  },
  whitePart: {
    flex: 0.5,
    backgroundColor: colors.primaryColor,
  },
  splashContainer: {
    flexDirection: "row",
    paddingHorizontal: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    width: width * 0.35,
    height: height * 0.15,
  },
  cardCont: {
    shadowColor: colors.blackColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: colors.primaryColor,
    borderRadius: 6,
    padding: 10,
    position: "absolute",
    bottom: "12%",
    width: "92%",
    alignSelf: "center",
  },
  arrowButton: {
    width: "15%",
    zIndex: 1,
    left: 20,
    top: 20,
  },
  bottomButtonContainer: {
    bottom: "2%",
    width: "100%",
    alignItems: "center",
  },
  bottomTextContainer: {
    flexDirection: "row",
    alignSelf: "center",
    bottom: "3%",
    position: "absolute",
  },
});

export default SignUp;
