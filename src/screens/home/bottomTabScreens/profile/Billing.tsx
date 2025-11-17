import React, { useEffect, useState } from "react";
import {
  View,
  Button,
  StyleSheet,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from "react-native";
import {
  CardField,
  CardForm,
  StripeProvider,
  useStripe,
} from "@stripe/stripe-react-native";
import { commonStyles } from "../../../../commons/CommonStyle";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import CustomTextInput from "../../../../components/customInput/CustomTextInput";
import {
  createPaymentMethodService,
  deletePaymentMethodService,
  getPaymentMethodService,
  stipeIntentService,
} from "../../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";
import AntDesign from "react-native-vector-icons/AntDesign";
import { colors } from "../../../../constants/colors";
import TextField from "../../../../components/customText/TextField";
import { dimensions } from "../../../../constants/dimenssions";
import { showMessage } from "react-native-flash-message";
import { stipePublishKey } from "../../../../constants/apiUrl";

const Billing = () => {
  const authToken = useSelector((state: any) => state.auth.authToken);
  const { confirmSetupIntent } = useStripe();
  //
  const [isLoading, setIsLoading] = useState(false);
  const [cardHolderName, setCardHolderName] = useState("");
  const [cardDetails, setCardDetails] = useState<any>({});

  const [intentData, setIntentData] = useState<any>({});

  //
  useEffect(() => {
    paymentDataGet();
  }, []);
  //
  const paymentDataGet = async () => {
    const response = await getPaymentMethodService(authToken, setIsLoading);
    setCardDetails(response?.payload?.method);
  };
  //
  const handlePayment = async () => {
    if (!cardHolderName) {
      Alert.alert("Error", "Please enter your name");
      return;
    }
    try {
      const response = await stipeIntentService(authToken, setIsLoading);
      //
      const clientSecret = response?.payload?.client_secret;
      //
      const { error, setupIntent } = await confirmSetupIntent(clientSecret, {
        paymentMethodType: "Card",
        paymentMethodData: {
          billingDetails: {
            name: cardHolderName,
          },
        },
      });
      //
      const createPayment = await createPaymentMethodService(
        setupIntent.paymentMethodId,
        authToken,
        setIsLoading
      );
      console.log(createPayment);
      paymentDataGet();
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Something went wrong with the payment.");
    }
  };
  //
  const handleDeleteCard = async () => {
    Alert.alert(
      "Delete Card", // Title of the alert
      "Are you sure you want to delete this card?", // Message
      [
        {
          text: "Cancel", // Text for the cancel button
          style: "cancel", // Type of the button (this one just closes the alert)
        },
        {
          text: "Delete", // Text for the delete button
          onPress: async () => {
            // If "Delete" is pressed, proceed with the deletion
            const response = await deletePaymentMethodService(
              authToken,
              setIsLoading
            );
            paymentDataGet();
            if (response) {
              showMessage({
                message: "Card deleted successfully",
                type: "success",
              });
            }
          },
          style: "destructive", // Optional: makes the button look like a destructive action (iOS only)
        },
      ],
      { cancelable: true } // Allows alert to be dismissed by clicking outside of it
    );
  };

  return (
    <StripeProvider publishableKey={stipePublishKey}>
      <SafeAreaView style={commonStyles.safeAreaContainer}>
        <CustomHeader title="Billing" showBackButton={true} />
        <View style={styles.container}>
          {cardDetails ? (
            <View style={styles.cardContainer2}>
              <View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      backgroundColor: colors.visaColor,
                      padding: 5,
                      borderRadius: 4,
                    }}
                  >
                    <TextField
                      text={`${cardDetails?.brand}`}
                      color={colors.primaryColor}
                      fontSize={dimensions.mediumFontSize}
                      fontWeight={"600"}
                    />
                  </View>

                  <TextField
                    text={`${cardDetails?.last_four}`}
                    color={colors.blackColor}
                    fontSize={dimensions.mediumFontSize}
                    fontWeight={"600"}
                    marginLeft={6}
                  />
                </View>

                <TextField
                  text={`Expiry ${cardDetails?.exp_month}/${cardDetails?.exp_year}`}
                  color={colors.blackColor}
                  fontSize={dimensions.mediumFontSize}
                  fontWeight={"500"}
                />
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={{ marginRight: 8 }}
                  onPress={handleDeleteCard}
                >
                  <AntDesign name="delete" size={18} color={colors.redError} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setCardDetails("")}>
                  <AntDesign name="edit" size={18} color={colors.blackColor} />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View>
              <CustomTextInput
                value={cardHolderName}
                onChangeText={setCardHolderName}
                label={"Card Holder Name"}
              />
              <CardForm
                style={styles.cardStyle}
                cardStyle={{
                  backgroundColor: colors.primaryColor,
                  textColor: colors.blackColor,
                  placeholderColor: colors.chatGray,
                }}
              />

              {/* <CardField
                postalCodeEnabled={false}
                placeholders={{
                  number: "4242 4242 4242 4242",
                }}
                cardStyle={styles.cardField}
                style={styles.cardContainer}
                onCardChange={(details) => {
                  setCardDetails(details);
                }}
              /> */}

              <Button title="Add Payment" onPress={handlePayment} />
            </View>
          )}
        </View>
        <LoadingModal loadinModal={isLoading} />
      </SafeAreaView>
    </StripeProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderColor: "#ddd",
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  cardContainer: {
    height: 50,
    marginVertical: 30,
    borderWidth: 0.5,
    borderRadius: 8,
    borderColor: "#ddd",
  },
  cardField: {
    backgroundColor: colors.primaryColor,
  },
  label: {
    marginBottom: 5,
    fontWeight: "bold",
    color: "#333",
  },
  cardContainer2: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },

  cardStyle: {
    width: "100%",
    height: 170,
    marginTop: 18,
  },
});

export default Billing;
