// import React, { useEffect, useState } from "react";
// import {
//   View,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   Image,
// } from "react-native";
// import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
// import { TextInput } from "react-native-paper";
// import { useNavigation } from "@react-navigation/native";
// import { appRoutes } from "../../constants/routes";
// import MaterialIcons from "react-native-vector-icons/MaterialIcons";
// import FilledButton from "../../components/button/FilledButton";
// import { stings } from "../../constants/stings";
// import { IMAGES } from "../../assets/images";
// import { colors } from "../../constants/colors";
// import { dimensions } from "../../constants/dimenssions";
// import TextField from "../../components/customText/TextField";
// // import { forgetPasswordApiCall } from "../../services/auth";
// import { emailRegx } from "../../constants/dummyData";
// import { showMessage } from "react-native-flash-message";
// import { forgetPasswordService } from "../../services/authServices";
// import LoadingModal from "../../components/loaderModal/LoaderModal";

// const ForgetPassword = () => {
//   const navigation = useNavigation<any>();

//   const [email, setEmail] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [counter, setCounter] = useState(60);
//   const [isResendDisabled, setIsResendDisabled] = useState(true);

//   const validator = () => {
//     if (!email) {
//       showMessage({
//         message: "Enter email",
//         type: "warning",
//       });
//     } else if (!emailRegx.test(email)) {
//       showMessage({
//         message: "Please enter a valid email",
//         type: "warning",
//       });
//     } else {
//       handleForgetPassword();
//     }
//   };

//   const handleForgetPassword = async () => {
//     try {
//       const payload = {
//         email,
//       };
//       setIsLoading(true);
//       const response = await forgetPasswordService(payload);
//       console.log(response);
//       if (response) {
//         // navigation.navigate(appRoutes.login);
//         // showMessage({
//         //   message: "Reset password email sent successfully",
//         //   type: "success",
//         // });

//         if (counter > 0) {
//           const timer = setTimeout(() => setCounter(counter - 1), 1000);
//           return () => clearTimeout(timer);
//         } else {
//           setIsResendDisabled(false);
//         }
//       }
//     } catch (error: any) {
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <KeyboardAwareScrollView
//         contentContainerStyle={styles.scrollContainer}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.headerPartCont}>
//           <TouchableOpacity
//             style={styles.arrowButton}
//             onPress={() => navigation.goBack()}
//           >
//             <MaterialIcons
//               name="arrow-back-ios"
//               color={colors.primaryColor}
//               size={22}
//             />
//           </TouchableOpacity>
//           <View style={styles.splashContainer}>
//             <Image
//               style={styles.logoImage}
//               source={IMAGES.whiteLog}
//               resizeMode="contain"
//             />
//           </View>
//         </View>
//         <View style={styles.whitePart}></View>
//         <View style={styles.cardCont}>
//           <TextField
//             text={stings.forgot_password_no_ques}
//             color={colors.secondaryColor}
//             fontSize={20}
//             fontWeight="700"
//             alignSelf="center"
//             marginBottom={6}
//           />
//           <TextField
//             text={stings.enter_your_email_to}
//             color={colors.blackColor}
//             fontSize={dimensions.mediumFontSize}
//             fontWeight="500"
//             alignSelf="center"
//             marginBottom={6}
//           />
//           <View style={styles.inputContainer}>
//             <TextInput
//               style={styles.input}
//               label="Email"
//               value={email}
//               onChangeText={(text) => setEmail(text)}
//             />
//           </View>
//           <View style={styles.buttonContainer}>
//             <FilledButton onPress={validator} title={stings.recover_password} />
//           </View>
//           <View style={styles.signupContainer}>
//             <TextField
//               text={stings.not_have_an_account}
//               color={colors.blackColor}
//               fontSize={dimensions.mediumFontSize}
//               fontWeight="700"
//             />
//             <TouchableOpacity
//               onPress={() =>
//                 navigation.navigate(appRoutes.signUp, { type: "client" })
//               }
//             >
//               <TextField
//                 text={stings.register_now}
//                 color={colors.blue}
//                 fontSize={dimensions.mediumFontSize}
//                 fontWeight="700"
//                 textDecorationLine="underline"
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAwareScrollView>
//       <LoadingModal loadinModal={isLoading} />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.primaryColor,
//   },
//   scrollContainer: {
//     flexGrow: 1,
//   },
//   headerPartCont: {
//     flex: 0.5,
//     backgroundColor: colors.secondaryColor,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   whitePart: {
//     flex: 0.5,
//   },
//   splashContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 20,
//     bottom: "30%",
//   },
//   logoImage: {
//     width: 100,
//     height: 100,
//     marginRight: 10,
//   },
//   arrowButton: {
//     position: "absolute",
//     left: 20,
//     top: 20,
//   },
//   cardCont: {
//     shadowColor: colors.blackColor,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//     backgroundColor: colors.primaryColor,
//     borderRadius: 6,
//     padding: 20,
//     position: "absolute",
//     top: "28%",
//     width: "92%",
//     alignSelf: "center",
//   },

//   inputContainer: {
//     justifyContent: "center",
//     marginBottom: 10,
//   },
//   input: {
//     backgroundColor: colors.primaryColor,
//     marginBottom: 10,
//     paddingHorizontal: 0,
//   },
//   buttonContainer: {
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   signupContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//   },
// });

// export default ForgetPassword;

import React, { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { appRoutes } from "../../constants/routes";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FilledButton from "../../components/button/FilledButton";
import { stings } from "../../constants/stings";
import { IMAGES } from "../../assets/images";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import TextField from "../../components/customText/TextField";
import { emailRegx } from "../../constants/dummyData";
import { showMessage } from "react-native-flash-message";
import { forgetPasswordService } from "../../services/authServices";
import LoadingModal from "../../components/loaderModal/LoaderModal";

const ForgetPassword = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [counter, setCounter] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [buttonText, setButtonText] = useState(stings.recover_password);

  const validator = () => {
    if (!email) {
      showMessage({
        message: "Enter email",
        type: "warning",
      });
    } else if (!emailRegx.test(email)) {
      showMessage({
        message: "Please enter a valid email",
        type: "warning",
      });
    } else {
      handleForgetPassword();
    }
  };

  const handleForgetPassword = async () => {
    try {
      const payload = {
        email,
      };
      setIsLoading(true);
      const response = await forgetPasswordService(payload);
      console.log(response);
      if (response) {
        showMessage({
          message: "Reset password email sent successfully",
          type: "success",
        });

        // Start timer and disable the button
        setIsResendDisabled(true);
        setButtonText("Resend Email");
        setCounter(60); // Reset counter
      }
    } catch (error: any) {
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let timer: any;
    if (counter > 0 && isResendDisabled) {
      timer = setTimeout(() => setCounter(counter - 1), 1000);
    } else if (counter === 0) {
      setIsResendDisabled(false); // Enable button after timer ends
    }
    return () => clearTimeout(timer);
  }, [counter, isResendDisabled]);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerPartCont}>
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
          <TextField
            text={stings.forgot_password_no_ques}
            color={colors.secondaryColor}
            fontSize={20}
            fontWeight="700"
            alignSelf="center"
            marginBottom={6}
          />
          <TextField
            text={stings.enter_your_email_to}
            color={colors.blackColor}
            fontSize={dimensions.mediumFontSize}
            fontWeight="500"
            alignSelf="center"
            marginBottom={6}
          />
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              label="Email"
              value={email}
              onChangeText={(text) => setEmail(text)}
            />
          </View>
          <View style={styles.buttonContainer}>
            <FilledButton
              onPress={validator}
              title={
                isResendDisabled ? `${buttonText} (${counter})` : buttonText
              }
              disabled={isResendDisabled}
            />
          </View>
          <View style={styles.signupContainer}>
            <TextField
              text={stings.not_have_an_account}
              color={colors.blackColor}
              fontSize={dimensions.mediumFontSize}
              fontWeight="700"
            />
            <TouchableOpacity
              onPress={() =>
                navigation.navigate(appRoutes.signUp, { type: "client" })
              }
            >
              <TextField
                text={stings.register_now}
                color={colors.blue}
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
    width: 100,
    height: 100,
    marginRight: 10,
  },
  arrowButton: {
    position: "absolute",
    left: 20,
    top: 20,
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
    top: "28%",
    width: "92%",
    alignSelf: "center",
  },

  inputContainer: {
    justifyContent: "center",
    marginBottom: 10,
  },
  input: {
    backgroundColor: colors.primaryColor,
    marginBottom: 10,
    paddingHorizontal: 0,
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

export default ForgetPassword;
