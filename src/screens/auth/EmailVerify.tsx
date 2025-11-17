import React, { useState, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Text,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { stings } from "../../constants/stings";
import { IMAGES } from "../../assets/images";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";
import TextField from "../../components/customText/TextField";
import LoadingModal from "../../components/loaderModal/LoaderModal";
import { emailVerifyService } from "../../services/authServices";
import CustomTextInput from "../../components/customInput/CustomTextInput";
import FilledButton from "../../components/button/FilledButton";
import { showMessage } from "react-native-flash-message";

const EmailVerification = () => {
  const navigation = useNavigation<any>();
  const routes = useRoute<any>();
  const { email } = routes?.params;
  const [counter, setCounter] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [code, setCode] = useState("");

  useEffect(() => {
    if (counter > 0) {
      const timer = setTimeout(() => setCounter(counter - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsResendDisabled(false);
    }
  }, [counter]);

  const handleResendEmail = async () => {
    try {
      const payload = {
        email,
      };
      setIsLoading(true);
      const response = await emailVerifyService(payload);
      setIsResendDisabled(true);
      setCounter(60);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  // const submitHandler = async () => {
  //   try {
  //     const payload = {
  //       email,
  //       code,
  //     };
  //     setIsLoading(true);
  //     const response = await emailVerifyService(payload);
  //     console.log(response);
  //   } catch (error) {
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  return (
    <SafeAreaView style={styles.container}>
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
          text={stings.email_verification}
          color={colors.secondaryColor}
          fontSize={20}
          fontWeight="700"
          alignSelf="center"
          marginBottom={6}
        />
        <TextField
          text={stings.email_verification_instruction}
          color={colors.blackColor}
          fontSize={dimensions.mediumFontSize}
          fontWeight="500"
          alignSelf="center"
          textAlign="center"
          marginBottom={6}
        />

        {/* <CustomTextInput
          value={code}
          onChangeText={setCode}
          label={"Enter Code"}
        />

        <FilledButton onPress={submitHandler} title="Submit" /> */}

        <View style={styles.timerContainer}>
          {isResendDisabled ? (
            <TextField
              text={`Resend in ${counter}s`}
              color={colors.secondaryColor}
              fontSize={dimensions.mediumFontSize}
              fontWeight="600"
            />
          ) : (
            <TouchableOpacity onPress={handleResendEmail}>
              <TextField
                text="Resend Verification Email"
                color={colors.blue}
                fontSize={dimensions.mediumFontSize}
                fontWeight="700"
                textDecorationLine="underline"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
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
    top: "47%",
    width: "92%",
    alignSelf: "center",
  },
  timerContainer: {
    alignItems: "center",
    marginTop: 20,
  },
});

export default EmailVerification;
