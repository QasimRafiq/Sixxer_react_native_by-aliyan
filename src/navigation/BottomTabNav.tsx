import React, { FC, useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  Modal,
  StyleSheet,
  SafeAreaView,
  Platform,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import Dashboard from "../screens/home/bottomTabScreens/Dashboard";
import Orders from "../screens/home/bottomTabScreens/Orders";
import Funds from "../screens/home/bottomTabScreens/Funds";
import Tickets from "../screens/home/bottomTabScreens/Tickets";
import { colors } from "../constants/colors";
import { appRoutes } from "../constants/routes";
import { commonStyles } from "../commons/CommonStyle";
import NormalText from "../components/customText/NormalText";
import Feather from "react-native-vector-icons/Feather";
import Entypo from "react-native-vector-icons/Entypo";
import { useNavigation } from "@react-navigation/native";
import TextField from "../components/customText/TextField";
import { useDispatch, useSelector } from "react-redux";
import { profileService } from "../services/homeServices";
import { setUserProfileData } from "../redux/slices/homeSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CustomHeaderProps } from "../components/interfaces/Interfaces";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Notification from "../screens/home/bottomTabScreens/notification/Notification";
import Profile from "../screens/home/bottomTabScreens/profile/Profile";
import EditProfile from "../screens/home/bottomTabScreens/profile/EditProfile";
import Billing from "../screens/home/bottomTabScreens/profile/Billing";

const Tab = createBottomTabNavigator();

const ProfileStack = createNativeStackNavigator(); // Create a Stack for Profile

// Profile Stack Component
const ProfileStackScreen: FC = () => (
  <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
    <ProfileStack.Screen
      name={appRoutes.notification}
      component={Notification}
    />
    <ProfileStack.Screen name={appRoutes.profile} component={Profile} />
    <ProfileStack.Screen name={appRoutes.editProfile} component={EditProfile} />
    <ProfileStack.Screen name={appRoutes.billing} component={Billing} />
  </ProfileStack.Navigator>
);

///Header
const CustomHeader: FC<CustomHeaderProps> = ({ title, onProfilePress }) => {
  const navigation = useNavigation<any>();
  const { userProfileData } = useSelector((state: any) => state?.home);
  const dispatch = useDispatch();
  const authToken = useSelector((state: any) => state.auth.authToken);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    profileFun();
  }, []);

  const profileFun = async () => {
    const response = await profileService(authToken, setIsLoading, navigation);
    dispatch(setUserProfileData(response?.payload));
  };

  return (
    <View style={styles.headerContainer}>
      <TextField
        text={title}
        color={colors.blackColor}
        fontSize={20}
        fontWeight="600"
        alignSelf="center"
      />
      <View style={styles.headerIcons}>
        <View style={styles.cashContainer}>
          <TextField
            text={`${userProfileData?.cash_display}`}
            color={colors.primaryColor}
            fontSize={16}
            fontWeight="600"
            alignSelf="center"
          />
        </View>

        <TouchableOpacity onPress={onProfilePress} style={styles.profileButton}>
          <Ionicons
            name="person-circle-outline"
            size={28}
            color={colors.blackColor}
          />
          <Ionicons
            name="chevron-down-outline"
            size={16}
            color={colors.blackColor}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
//
const BottomTabNav = () => {
  const navigation = useNavigation<any>();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isProfileModalVisible, setIsProfileModalVisible] = useState(false);
  //
  const handlePlusPress = () => {
    setIsModalVisible(true);
  };
  //
  const closeModal = () => {
    setIsModalVisible(false);
  };
  //
  const handleProfilePress = () => {
    setIsProfileModalVisible(!isProfileModalVisible);
  };
  //
  const closeProfileModal = () => {
    setIsProfileModalVisible(false);
  };
  //
  const profilePress = () => {
    navigation.navigate(appRoutes.profile);
    setIsProfileModalVisible(false);
  };
  //
  const logoutAlert = async () => {
    setIsProfileModalVisible(false);
    await AsyncStorage.clear();
    navigation.navigate(appRoutes.login);
  };
  //
  const newOrderPress = () => {
    setIsModalVisible(false);
    navigation.navigate(appRoutes.newOrder);
  };
  //
  const affiliatesPress = () => {
    setIsModalVisible(false);
    navigation.navigate(appRoutes.affiliates);
  };
  //
  const subscriptionPress = () => {
    setIsModalVisible(false);
    navigation.navigate(appRoutes.subscription);
  };
  //
  const quotePress = () => {
    setIsModalVisible(false);
    navigation.navigate(appRoutes.quote);
  };

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: any;
            if (route.name === appRoutes.dashboard) {
              iconName = focused ? "home" : "home-outline";
            } else if (route.name === appRoutes.orders) {
              iconName = focused ? "folder-open" : "folder-open-outline";
            } else if (route.name === appRoutes.funds) {
              iconName = focused ? "wallet" : "wallet-outline";
            } else if (route.name === appRoutes.tickets) {
              iconName = focused ? "ticket" : "ticket-outline";
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarShowLabel: true,
          header: () => (
            <CustomHeader
              title={
                route.name === appRoutes.dashboard ? "Dashboard" : route.name
              }
              onProfilePress={handleProfilePress}
            />
          ),
          tabBarActiveTintColor: colors.secondaryColor,
          tabBarInactiveTintColor: colors.grayColor,
          tabBarStyle: [
            {
              display: "flex",
            },
            null,
          ],
        })}
      >
        <Tab.Screen name={appRoutes.dashboard} component={Dashboard} />
        <Tab.Screen name={appRoutes.orders} component={Orders} />
        <Tab.Screen
          name="Plus"
          component={View} // Empty screen
          options={{
            tabBarLabel: () => null, // Hide label
            tabBarIcon: () => (
              <TouchableOpacity
                onPress={handlePlusPress}
                style={styles.plusButton}
              >
                <Ionicons
                  name="add-circle"
                  size={50}
                  color={colors.thirdColor}
                />
              </TouchableOpacity>
            ),
          }}
          listeners={() => ({
            tabPress: (e) => {
              e.preventDefault(); // Prevents default navigation
              handlePlusPress();
            },
          })}
        />
        <Tab.Screen name={appRoutes.funds} component={Funds} />
        <Tab.Screen name={appRoutes.tickets} component={Tickets} />
      </Tab.Navigator>
      {/* Modal for Plus button */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <TouchableOpacity
          style={styles.profileModalOverlay}
          onPress={closeModal}
        >
          <View style={styles.plusModalContainer}>
            <TouchableOpacity
              onPress={newOrderPress}
              style={styles.plusButtons}
            >
              <Feather
                name="folder-plus"
                size={24}
                style={{ marginRight: 4 }}
                color={colors.secondaryColor}
              />
              <NormalText text="New Order" />
            </TouchableOpacity>

            <View style={commonStyles.horizontalLine} />

            <TouchableOpacity
              onPress={affiliatesPress}
              style={styles.plusButtons}
            >
              <Ionicons
                name="people-circle-sharp"
                size={24}
                style={{ marginRight: 4 }}
                color={colors.secondaryColor}
              />
              <NormalText text="Affiliates" />
            </TouchableOpacity>
            <View style={commonStyles.horizontalLine} />

            <TouchableOpacity
              onPress={subscriptionPress}
              style={styles.plusButtons}
            >
              <Entypo
                name="graduation-cap"
                size={24}
                style={{ marginRight: 4 }}
                color={colors.secondaryColor}
              />
              <NormalText text="Subscription" />
            </TouchableOpacity>

            <TouchableOpacity onPress={quotePress} style={styles.plusButtons}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={24}
                style={{ marginRight: 4 }}
                color={colors.secondaryColor}
              />
              <NormalText text="Quotes" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Modal for Profile dropdown */}
      <Modal
        visible={isProfileModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeProfileModal}
      >
        <TouchableOpacity
          style={styles.profileModalOverlay}
          onPress={closeProfileModal}
        >
          <View style={styles.profileModalContent}>
            <TouchableOpacity onPress={profilePress}>
              <NormalText text="Profile" />
            </TouchableOpacity>
            <TouchableOpacity onPress={logoutAlert}>
              <NormalText text="Logout" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.primaryColor,
    borderBottomWidth: 0.5,
    borderColor: colors.grayColor,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  plusButton: {
    justifyContent: "center",
    alignItems: "center",
    bottom: 20,
  },
  plusModalContainer: {
    padding: 10,
    backgroundColor: colors.primaryColor,
    alignSelf: "center",
    bottom: Platform.OS === "ios" ? 130 : 65,
    borderWidth: 0.5,
    borderRadius: 10,
  },
  closeButton: {
    alignSelf: "flex-end",
    padding: 10,
  },
  closeText: {
    color: "white",
    fontSize: 24,
  },

  profileModalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.0)",
  },
  profileModalContent: {
    width: 150,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 10,
    marginRight: 16,
    marginBottom: 16,
    position: "absolute",
    top: Platform.OS === "ios" ? 90 : 50,
    right: 0,
    borderWidth: 0.5,
  },
  profileModalText: {
    fontSize: 16,
    paddingVertical: 8,
  },
  plusButtons: {
    flexDirection: "row",
    alignItems: "center",
  },
  cashContainer: {
    backgroundColor: colors.secondaryColor,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
});

export default BottomTabNav;
