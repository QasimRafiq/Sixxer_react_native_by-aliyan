import SignUp from "../screens/auth/SignUp";
import Splash from "../screens/auth/Splash";
import { useNavigation } from "@react-navigation/native";
import Login from "../screens/auth/Login";
import ForgetPassword from "../screens/auth/ForgetPassword";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { appRoutes } from "../constants/routes";
import Dashboard from "../screens/home/bottomTabScreens/Dashboard";
import EmailVerify from "../screens/auth/EmailVerify";
import BottomTabNav from "./BottomTabNav";
import Notification from "../screens/home/bottomTabScreens/notification/Notification";
import Profile from "../screens/home/bottomTabScreens/profile/Profile";
import EditProfile from "../screens/home/bottomTabScreens/profile/EditProfile";
import NewOrder from "../screens/home/bottomTabScreens/plusScreens/NewOrder";
import Affiliates from "../screens/home/bottomTabScreens/plusScreens/Affiliates";
import Subscription from "../screens/home/bottomTabScreens/plusScreens/Subscription";
import NotificationSettings from "../screens/home/bottomTabScreens/profile/NotificationSettings";
import Billing from "../screens/home/bottomTabScreens/profile/Billing";
import ChatScreen from "../screens/home/bottomTabScreens/chatScreen/ChatScreen";
import Quotes from "../screens/home/bottomTabScreens/plusScreens/Quotes";

const Stack = createNativeStackNavigator<any>();

const RootNavigator: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade" }}>
      {/* auth */}
      <Stack.Screen name={appRoutes.splash} component={Splash} />

      <Stack.Screen name={appRoutes.login} component={Login} />
      <Stack.Screen
        name={appRoutes.forgetPassword}
        component={ForgetPassword}
      />
      <Stack.Screen name={appRoutes.signUp} component={SignUp} />
      <Stack.Screen name={appRoutes.emailVerify} component={EmailVerify} />
      <Stack.Screen name={appRoutes.bottomTabNav} component={BottomTabNav} />
      <Stack.Screen name={appRoutes.chatScreen} component={ChatScreen} />

      <Stack.Screen name={appRoutes.notification} component={Notification} />
      <Stack.Screen name={appRoutes.profile} component={Profile} />
      <Stack.Screen name={appRoutes.editProfile} component={EditProfile} />
      <Stack.Screen name={appRoutes.newOrder} component={NewOrder} />
      <Stack.Screen name={appRoutes.affiliates} component={Affiliates} />
      <Stack.Screen name={appRoutes.subscription} component={Subscription} />
      <Stack.Screen name={appRoutes.quote} component={Quotes} />
      <Stack.Screen
        name={appRoutes.notificationSettings}
        component={NotificationSettings}
      />
      <Stack.Screen name={appRoutes.billing} component={Billing} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
