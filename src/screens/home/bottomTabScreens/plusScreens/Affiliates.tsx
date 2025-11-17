import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import { commonStyles } from "../../../../commons/CommonStyle";
import { colors } from "../../../../constants/colors";

import CustomCards from "../../../../components/customCards/CustomCards";
import TextField from "../../../../components/customText/TextField";
import CustomTextInput from "../../../../components/customInput/CustomTextInput";
import SmallButton from "../../../../components/button/SmallButton";
import CustomTable from "../../../../components/customTable/CustomTable";
import TitleText from "../../../../components/customText/TitleText";
import {
  affiliatesHistoryService,
  affiliatesStatsService,
} from "../../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";
import { mappedAffiliatesHistoryTableData } from "../../../../constants/dummyData";
import Clipboard from "@react-native-clipboard/clipboard";
import { showMessage } from "react-native-flash-message";
const Affiliates = () => {
  const authToken = useSelector((state: any) => state.auth.authToken);

  const [referenceLink, setReferenceLink] = useState(
    "https://tw.sixerr.com/register/2"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [affiliatesStatsData, setAffiliatesStatsData] = useState<any>({});
  const [affiliatesHistoryData, setAffiliatesHistoryData] = useState<any>([]);

  const cardData: any = [
    {
      title: "Users\nReferred",
      subtitle: affiliatesStatsData?.registered,
      icon: "progress-full",
      color: colors.primaryColor,
    },
    {
      title: "Total\nEarned",
      subtitle: `$${affiliatesStatsData?.revenue}`,
      icon: "wallet",
      color: colors.primaryColor,
    },
    {
      title: "Withdrawn",
      subtitle: `$${affiliatesStatsData?.commission}`,
      icon: "check",
      color: colors.primaryColor,
    },
  ];

  useEffect(() => {
    affiliatesStatsFun();
    affiliatesHistoryFun();
  }, []);
  ///
  const affiliatesHistoryFun = async () => {
    const response = await affiliatesHistoryService(authToken, setIsLoading);
    setAffiliatesHistoryData(
      mappedAffiliatesHistoryTableData(response?.payload)
    );
  };
  ///
  const affiliatesStatsFun = async () => {
    const response = await affiliatesStatsService(authToken, setIsLoading);
    setAffiliatesStatsData(response?.payload);
  };

  // Function to copy text to clipboard
  const copyToClipboard = () => {
    Clipboard.setString(referenceLink);
    showMessage({
      message: "Reference link copied",
      type: "success",
    });
  };
  const headers = ["Month", "Clicks", "Registered", "Commission", "Status"];

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="Affiliates" showBackButton={true} />
      <ScrollView>
        <View style={commonStyles.componentViewContainer}>
          <CustomCards cardsData={cardData} />

          <TextField
            text={"Refer and Earn today!"}
            color={colors.blackColor}
            fontSize={20}
            fontWeight="600"
            marginBottom={8}
          />

          <TextField
            text={`Use the link below to refer members to Sixerr and earn a flat 10% commission, forever!`}
            color={colors.blackColor}
            fontSize={16}
            fontWeight="500"
          />

          <CustomTextInput
            value={referenceLink}
            onChangeText={setReferenceLink}
            label={"Reference Link"}
            editable={false}
          />
          <SmallButton
            onPress={copyToClipboard}
            title={"Copy Link"}
            style={{
              width: "48%",
            }}
          />
          <TitleText text="Affiliates History" />

          <CustomTable
            headers={headers}
            data={affiliatesHistoryData}
            style={undefined}
          />
        </View>
      </ScrollView>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};
export default Affiliates;
const styles = StyleSheet.create({});
