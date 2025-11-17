import { SafeAreaView, ScrollView, View, Platform } from "react-native";
import React, { useEffect, useState } from "react";
import { commonStyles } from "../../../commons/CommonStyle";
import CustomTable from "../../../components/customTable/CustomTable";
import SmallButton from "../../../components/button/SmallButton";
import { appRoutes } from "../../../constants/routes";
import { useNavigation } from "@react-navigation/native";
import CustomDropdown from "../../../components/customDropdown/CustomDropdown";
import { Searchbar } from "react-native-paper";
import { useSelector } from "react-redux";
import {
  orderStatsService,
  ordersService,
} from "../../../services/homeServices";
import CustomCards from "../../../components/customCards/CustomCards";
import { colors } from "../../../constants/colors";
import LoadingModal from "../../../components/loaderModal/LoaderModal";
import NormalText from "../../../components/customText/NormalText";
import { mappedOrders } from "../../../constants/dummyData";

const Orders = () => {
  const navigation = useNavigation<any>();
  const authToken = useSelector((state: any) => state.auth.authToken);
  //
  const [isLoading, setIsLoading] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string>("0");
  const [searchQuery, setSearchQuery] = useState("");
  const [ordersStatsData, setOrdersStatsData] = useState<any>({});
  const [ordersData, setOrdersData] = useState<any>([]);
  //
  const dropDownData = [
    { label: "All", value: "0" },
    { label: "Pending", value: "1" },
    { label: "Active", value: "2" },
    { label: "Completed", value: "3" },
    { label: "Cancelled", value: "4" },
  ];
  ///
  const handleDropdownChange = async (item: {
    label: string;
    value: string;
  }) => {
    setSelectedValue(item.value);
    switch (item.value) {
      case "0":
        const response = await ordersService(
          authToken,
          setIsLoading,
          selectedValue
        );
        setOrdersData(mappedOrders(response?.payload?.data) || []);

        break;
      case "1":
        {
          const response = await ordersService(
            authToken,
            setIsLoading,
            selectedValue
          );
          setOrdersData(mappedOrders(response?.payload?.data) || []);
        }
        break;
      case "2":
        {
          const response = await ordersService(
            authToken,
            setIsLoading,
            selectedValue
          );
          setOrdersData(mappedOrders(response?.payload?.data) || []);
        }
        break;
      case "3":
        {
          const response = await ordersService(
            authToken,
            setIsLoading,
            selectedValue
          );
          setOrdersData(mappedOrders(response?.payload?.data) || []);
        }
        break;
      case "4":
        {
          const response = await ordersService(
            authToken,
            setIsLoading,
            selectedValue
          );
          setOrdersData(mappedOrders(response?.payload?.data) || []);
        }
        break;
      default:
        setOrdersData([]);
    }
  };
  //
  const headers = [
    "ID",
    "DATE",
    "ORDER DETAILS",
    "QUANTITY",
    "COST",
    "START COUNT",
    "STATUS",
    "ACTION",
  ];
  //
  useEffect(() => {
    orderStatsFun();
    ordersFun();
  }, []);
  //
  const orderStatsFun = async () => {
    const response = await orderStatsService(authToken, setIsLoading);
    setOrdersStatsData(response?.payload);
  };
  //
  const ordersFun = async () => {
    const response = await ordersService(
      authToken,
      setIsLoading,
      selectedValue
    );
    setOrdersData(mappedOrders(response?.payload?.data));
  };
  ///
  const cardData = [
    {
      title: "Pending",
      subtitle: ordersStatsData?.pending,
      icon: "progress-full",
      color: colors.primaryColor,
    },
    {
      title: "Active",
      subtitle: ordersStatsData?.inProgress,
      icon: "wallet",
      color: colors.primaryColor,
    },
    {
      title: "Completed",
      subtitle: ordersStatsData?.completed,
      icon: "check",
      color: colors.primaryColor,
    },

    {
      title: "Total",
      subtitle: ordersStatsData?.total,
      icon: "database",
      color: colors.primaryColor,
    },
  ];
  /// Filter tickets based on search query
  const filteredOrdersData = ordersData?.filter((orders: any) => {
    return orders?.orderDetails
      ?.toLowerCase()
      .includes(searchQuery?.toLowerCase());
  });
  ///
  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <ScrollView>
        <View style={commonStyles.componentViewContainer}>
          <CustomCards cardsData={cardData} />
          <View
            style={{
              width: "40%",
              alignSelf: "flex-end",
            }}
          >
            <SmallButton
              title="+ New Order"
              onPress={() => navigation.navigate(appRoutes.newOrder)}
              style={{ backgroundColor: colors.thirdColor }}
            />
          </View>
          <View
            style={{
              marginBottom: 10,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Searchbar
              style={{ width: "55%", height: 40 }}
              inputStyle={{ paddingBottom: Platform.OS === "ios" ? 16 : 26 }}
              placeholder="Search"
              onChangeText={setSearchQuery}
              value={searchQuery}
            />
            <CustomDropdown
              width={"40%"}
              dropDownData={dropDownData}
              placeHolder={selectedValue}
              value={selectedValue}
              onFocus={() => console.log("Dropdown focused")}
              onBlur={() => console.log("Dropdown blurred")}
              onChange={handleDropdownChange}
              borderRadius={10}
            />
          </View>

          {filteredOrdersData?.length != 0 ? (
            <CustomTable
              headers={headers}
              data={filteredOrdersData}
              style={undefined}
            />
          ) : (
            <View style={commonStyles.emptyTableContainer}>
              <NormalText text="No data to show" />
            </View>
          )}

          {/* {ordersData?.length != 0 ? (
            <CustomTable
              headers={headers}
              data={ordersData}
              style={undefined}
            />
          ) : (
            <View style={commonStyles.emptyTableContainer}>
              <NormalText text="No data to show" />
            </View>
          )} */}
        </View>
      </ScrollView>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default Orders;
