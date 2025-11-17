import { ScrollView, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native";
import { commonStyles } from "../../../commons/CommonStyle";
import DashboardCards from "../../../components/dashbordCards/DashboardCards";
import TitleText from "../../../components/customText/TitleText";
import CustomTable from "../../../components/customTable/CustomTable";
import CustomDropdown from "../../../components/customDropdown/CustomDropdown";
import { colors } from "../../../constants/colors";
import { dashboardService } from "../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../components/loaderModal/LoaderModal";
import NormalText from "../../../components/customText/NormalText";
import {
  dropDownDashboardData,
  mappedDashboardFundsTableData,
  mappedDashboardOrdersTableData,
  mappedDashboardTicketsTableData,
} from "../../../constants/dummyData";
import { useNavigation } from "@react-navigation/native";
import { appRoutes } from "../../../constants/routes";

const Dashboard = () => {
  const authToken = useSelector((state: any) => state.auth.authToken);
  const { userProfileData } = useSelector((state: any) => state?.home);
  const navigation = useNavigation<any>();

  const [selectedValue, setSelectedValue] = useState<string>("orders");
  const [dashboardData, setDashboardData] = useState<any>({});
  const [tableData, setTableData] = useState<any>([]);
  const [tableChangeData, setTableChangeData] = useState<any>([]);
  const [announcementData, setAnnouncementData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Handle dropdown changes and update table data
  const handleDropdownChange = (item: { label: string; value: string }) => {
    setSelectedValue(item.value);
    // Update the table data based on the selected value
    switch (item.value) {
      case "orders":
        setTableData(
          mappedDashboardOrdersTableData(tableChangeData?.orders) || []
        );
        break;
      case "funds":
        setTableData(
          mappedDashboardFundsTableData(tableChangeData?.funds) || []
        );
        break;
      case "tickets":
        setTableData(
          mappedDashboardTicketsTableData(tableChangeData?.tickets) || []
        );
        break;
      default:
        setTableData([]);
    }
  };

  const dashboardFun = async () => {
    const response = await dashboardService(authToken, setIsLoading);
    // Update stats and recent activities
    setDashboardData(response?.payload?.stats);
    // Set announcements data
    setAnnouncementData(response?.payload?.announcements);
    // Set table data for recent orders (default)
    setTableChangeData(response?.payload?.recent);
    //
    setTableData(
      mappedDashboardOrdersTableData(response?.payload?.recent?.orders) || []
    );
  };

  useEffect(() => {
    dashboardFun();
  }, []);
  //
  const headers = ["SERVICE", "COST", "START", "DATE", "STATUS"];
  const headersTickets = [
    "SUBJECT",
    "NUMBER",
    "DEPARTMENT",
    "UPDATE",
    "STATUS",
  ];
  const headersFunds = [
    "TID",
    "Method",
    "Amount",
    "Date",
    // "Invoice"
  ];

  const cardPressHandler = (screenName: any) => {
    navigation.navigate(screenName);
  };
  //
  const cardData = [
    {
      title: "Active\nOrders",
      subtitle: dashboardData?.orders,
      icon: "progress-full",
      color: colors.primaryColor,
      onPress: () => cardPressHandler(appRoutes.orders),
    },
    {
      title: "Available\nFunds",
      subtitle: userProfileData?.cash_display,
      icon: "wallet",
      color: colors.primaryColor,
      onPress: () => cardPressHandler(appRoutes.funds),
    },
    {
      title: "Active\nTickets",
      subtitle: dashboardData?.tickets,
      icon: "check",
      color: colors.primaryColor,
      onPress: () => cardPressHandler(appRoutes.tickets),
    },
    {
      title: "Active\nDiscount",
      subtitle: dashboardData?.membership,
      icon: "emoji-sad",
      color: colors.primaryColor,
      onPress: () => cardPressHandler(appRoutes.subscription),
    },
  ];
  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <ScrollView>
        <View style={commonStyles.componentViewContainer}>
          <TitleText text="Welcome!" />
          <DashboardCards cardData={cardData} />
          <View style={styles.bottomContainer}>
            <TitleText text="Recent Activity" />
            <CustomDropdown
              dropDownData={dropDownDashboardData}
              placeHolder={selectedValue}
              value={selectedValue}
              onFocus={() => console.log("Dropdown focused")}
              onBlur={() => console.log("Dropdown blurred")}
              onChange={handleDropdownChange}
              borderRadius={10}
            />
          </View>
          {tableData?.length != 0 ? (
            <CustomTable
              headers={
                selectedValue === "tickets"
                  ? headersTickets
                  : selectedValue === "funds"
                  ? headersFunds
                  : headers
              }
              data={tableData}
              style={undefined}
            />
          ) : (
            <View style={commonStyles.emptyTableContainer}>
              <NormalText text="No data to show" />
            </View>
          )}

          <TitleText text="Announcements" />
          <View style={styles.announcementsCard}>
            {announcementData?.length ? (
              announcementData?.map((announcement: any, index: number) => (
                <View key={index} style={styles.announcementItem}>
                  <TitleText text={`${index + 1}-${announcement.title}`} />
                  <NormalText text={announcement.message} />
                </View>
              ))
            ) : (
              <NormalText text="No featured announcement" />
            )}
          </View>
        </View>
      </ScrollView>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  announcementsCard: {
    backgroundColor: colors.primaryColor,
    padding: 16,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bottomContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  announcementItem: {},
});
