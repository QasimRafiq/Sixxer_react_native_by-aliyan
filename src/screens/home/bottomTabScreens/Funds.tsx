import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native";
import { commonStyles } from "../../../commons/CommonStyle";
import FundsCards from "../../../components/fundsCard/FundsCard";
import NormalText from "../../../components/customText/NormalText";
import TitleText from "../../../components/customText/TitleText";
import { colors } from "../../../constants/colors";
import CustomTextInput from "../../../components/customInput/CustomTextInput";
import SmallButton from "../../../components/button/SmallButton";
import CustomCards from "../../../components/customCards/CustomCards";
import { fundsService } from "../../../services/homeServices";
import { useSelector } from "react-redux";
import TextField from "../../../components/customText/TextField";
import LoadingModal from "../../../components/loaderModal/LoaderModal";

const Funds = () => {
  const authToken = useSelector((state: any) => state.auth.authToken);
  const { userProfileData } = useSelector((state: any) => state?.home);

  const [isLoading, setIsLoading] = useState(false);
  const [isStripeEnable, setIsStripeEnable] = useState(false);

  const [cash, setCash] = useState("");
  const [cardHolderName, setCardHolderName] = useState("");
  const [fundsStatsData, setFundsStatsData] = useState<any>({});

  useEffect(() => {
    orderStatsFun();
  }, []);
  //
  const orderStatsFun = async () => {
    const response = await fundsService(authToken, setIsLoading);

    setFundsStatsData(response?.payload);
  };

  ///
  const cardData = [
    {
      title: "Transactions",
      subtitle: `$${fundsStatsData?.transactions}`,
      icon: "progress-full",
      color: colors.primaryColor,
    },
    {
      title: "Available Funds",
      subtitle: `${userProfileData?.cash_display}`,
      icon: "wallet",
      color: colors.primaryColor,
    },
    {
      title: "Total Added",
      subtitle: `$${fundsStatsData?.total_funds_added}`,
      icon: "check",
      color: colors.primaryColor,
    },
  ];
  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <ScrollView>
        <View style={commonStyles.componentViewContainer}>
          <CustomCards cardsData={cardData} />
          <View
            style={[
              commonStyles.emptyTableContainer,
              { paddingHorizontal: 10, alignItems: "flex-start" },
            ]}
          >
            <NormalText
              text={`How do you want to pay?\nPlease select a payment method to add funds to your account.`}
            />
            {/* <TextField
            text={"Stripe"}
            color={colors.blackColor}
            fontSize={20}
            fontWeight="600"
          /> */}
            <NormalText text={`Pay using visa, Mastercard, AMX.`} />
            <TouchableOpacity
              onPress={() => setIsStripeEnable(!isStripeEnable)}
            >
              <TitleText text="Stripe" color={colors.secondaryColor} />
            </TouchableOpacity>
          </View>

          {/* <NormalText
            text={`Secured Checkout\nYou are connected to a secure encrypted SSL server.\nFunds Available: $0`}
          /> */}
          {isStripeEnable && (
            <>
              <CustomTextInput
                value={cash}
                onChangeText={setCash}
                label={"Cash"}
              />
              <CustomTextInput
                value={cardHolderName}
                onChangeText={setCardHolderName}
                label={"Card Holder Name"}
              />
              <View style={styles.buttonContainer}>
                <SmallButton
                  onPress={() => setIsStripeEnable(!isStripeEnable)}
                  title={"Close"}
                  titleColor={colors.blackColor}
                  style={{
                    backgroundColor: colors.primaryColor,
                    borderWidth: 0.5,
                    width: "48%",
                  }}
                />
                <SmallButton
                  onPress={() => console.log("first")}
                  title={"Deposit"}
                  style={{ width: "48%" }}
                />
              </View>
            </>
          )}
        </View>
      </ScrollView>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default Funds;

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
});
