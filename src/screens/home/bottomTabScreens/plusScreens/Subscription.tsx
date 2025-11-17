import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import { commonStyles } from "../../../../commons/CommonStyle";
import CustomCards from "../../../../components/customCards/CustomCards";
import { colors } from "../../../../constants/colors";
import TextField from "../../../../components/customText/TextField";
import FilledButton from "../../../../components/button/FilledButton";
import {
  subscriptionPlansService,
  subscriptionStatsService,
} from "../../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";
import { dimensions } from "../../../../constants/dimenssions";

const Subscription = () => {
  const authToken = useSelector((state: any) => state.auth.authToken);

  const [isLoading, setIsLoading] = useState(false);

  const [SubscriptionStatsData, setSubscriptionStatsData] = useState<any>({});
  const [plansData, setPlansData] = useState([]);

  useEffect(() => {
    subscriptionStatsFun();
    plansFun();
  }, []);

  const subscriptionStatsFun = async () => {
    const response = await subscriptionStatsService(authToken, setIsLoading);
    setSubscriptionStatsData(response?.payload);
  };
  //
  const plansFun = async () => {
    const response = await subscriptionPlansService(authToken, setIsLoading);
    setPlansData(response?.payload);
  };

  const cardData: any = [
    {
      title: "Active\nPlan",
      subtitle: `None`,
      icon: "megaphone",
      color: colors.primaryColor,
    },
    {
      title: "Active\nDiscount",
      subtitle: `${SubscriptionStatsData?.membership}%`,
      icon: "progress-full",
      color: colors.primaryColor,
    },
    {
      title: "Total\nSaved",
      subtitle: `$${SubscriptionStatsData?.savings}`,
      icon: "wallet",
      color: colors.primaryColor,
    },
    {
      title: "Joined",
      subtitle: `${new Date(SubscriptionStatsData?.joined).toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric", year: "numeric" }
      )}`,
      icon: "check",
      color: colors.primaryColor,
    },
  ];

  const renderPlanItem = ({ item }: any) => {
    return (
      <View
        style={[
          commonStyles.emptyTableContainer,
          {
            alignItems: "center",
            paddingHorizontal: 12,
            marginBottom: 16,
            borderWidth: 0.5,
            borderRadius: 8,
          },
        ]}
      >
        <TextField
          text={`${item.name}`}
          color={colors.blackColor}
          fontSize={20}
          fontWeight="600"
          marginBottom={8}
        />

        <TextField
          text={`Get ${item?.discount}% flat discount`}
          color={colors.blackColor}
          fontSize={15}
          fontWeight="500"
          marginBottom={8}
        />

        <TextField
          text={`${item.price_display} /${item.abbreviation}`}
          color={colors.secondaryColor}
          fontSize={20}
          fontWeight="900"
          marginBottom={8}
        />

        <TextField
          text={item.description?.replace(/<\/?[^>]+(>|$)/g, "")}
          color={colors.blackColor}
          fontSize={15}
          fontWeight="500"
          textAlign="center"
          marginBottom={12}
          lineHeight={15}
        />
        <FilledButton
          title="Subscribe"
          marginVertical={1}
          buttonColor={colors.thirdColor}
          lineHeight={20}
        />
      </View>
    );
  };
  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="Subscription" showBackButton={true} />
      {/* Subscription  */}
      <FlatList
        ListHeaderComponent={
          <>
            <CustomCards cardsData={cardData} />

            <TextField
              text={"Choose Your Plan"}
              color={colors.blackColor}
              fontSize={20}
              fontWeight="600"
              marginBottom={8}
              marginTop={-16}
            />
            <TextField
              text={
                "Subscribe to become a member and enjoy a flat discount on all services, priority support, and faster order processing."
              }
              color={colors.blackColor}
              fontSize={16}
              fontWeight="500"
              marginBottom={8}
            />
          </>
        }
        data={plansData}
        renderItem={renderPlanItem}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={{
          marginTop: 10,
          padding: dimensions.mediumPadding,
        }}
      />
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};
export default Subscription;
const styles = StyleSheet.create({});
