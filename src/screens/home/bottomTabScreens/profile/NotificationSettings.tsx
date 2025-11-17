import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet, SafeAreaView } from "react-native";
import { Text, Checkbox } from "react-native-paper";
import { colors } from "../../../../constants/colors";
import { commonStyles } from "../../../../commons/CommonStyle";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import TextField from "../../../../components/customText/TextField";
import FilledButton from "../../../../components/button/FilledButton";
import {
  notificationSettingService,
  notificationSettingUpdateService,
} from "../../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";

const NotificationSettings = () => {
  const navigation = useNavigation<any>();
  const authToken = useSelector((state: any) => state.auth.authToken);
  const [isLoading, setIsLoading] = useState(false);

  const [notificationsData, setNotificationsData] = useState<any>(null);
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    notificationSettingFun();
  }, []);

  useEffect(() => {
    // When notificationsData is fetched, initialize the settings state
    if (notificationsData) {
      const initialSettings: any = {};
      notificationsData.notifications.forEach((notification: any) => {
        if (!initialSettings[notification.module]) {
          initialSettings[notification.module] = {};
        }
        initialSettings[notification.module][notification.name] =
          notificationsData.user_notifications.includes(notification.id);
      });
      setSettings(initialSettings);
    }
  }, [notificationsData]);

  const notificationSettingFun = async () => {
    const response = await notificationSettingService(authToken, setIsLoading);
    setNotificationsData(response?.payload);
  };

  const toggleSetting = (category: string, key: string) => {
    setSettings((prevSettings: any) => ({
      ...prevSettings,
      [category]: {
        ...prevSettings[category],
        [key]: !prevSettings[category][key],
      },
    }));
  };

  const renderCategory = (category: string, title: string) => {
    if (!settings[category]) return null; // If settings for this category don't exist, return nothing
    return (
      <View style={styles.categoryContainer}>
        <Text style={styles.categoryTitle}>{title}</Text>
        {Object.entries(settings[category]).map(([key, value]) => (
          <View style={styles.checkboxContainer} key={key}>
            <Checkbox
              status={value ? "checked" : "unchecked"}
              onPress={() => toggleSetting(category, key)}
              color={colors.secondaryColor}
            />
            <Text style={styles.checkboxText}>
              {key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase())}
            </Text>
          </View>
        ))}
      </View>
    );
  };
  //=============>

  const saveButtonHandler = async () => {
    // Extract the enabled notification ids based on the settings
    const enabledNotifications = notificationsData.notifications
      .filter((notification: any) => {
        return settings[notification.module]?.[notification.name];
      })
      .map((notification: any) => notification.id);

    const payload = {
      notifications: enabledNotifications, // Create the payload with the enabled notifications
    };

    // Call the service to update the notification settings
    const response = await notificationSettingUpdateService(
      payload,
      authToken,
      setIsLoading
    );

    if (response?.metadata?.success) {
      showMessage({
        message: "Setting updated successfully",
        type: "success",
      });
      navigation.goBack();
    } else {
      console.log("Failed to update settings");
    }
  };

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="Notifications Setting" showBackButton={true} />
      <View style={commonStyles.componentViewContainer}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Notifications</Text>
          <Text style={styles.subtitle}>
            Manage notifications for your account, orders, and security all in
            one place.
          </Text>

          {renderCategory("order", "Orders")}
          {renderCategory("transaction", "Transactions")}
          {renderCategory("ticket", "Tickets")}
          {renderCategory("auth", "Security")}
          {renderCategory("user", "Account")}
          {renderCategory("affiliate", "Affiliates")}

          <View style={styles.categoryContainer}>
            <Text style={styles.categoryTitle}>Newsletter</Text>
            <View style={styles.checkboxContainer}>
              <Checkbox
                status={
                  settings.newsletter?.subscribe ? "checked" : "unchecked"
                }
                onPress={() => toggleSetting("newsletter", "subscribe")}
                color={colors.secondaryColor}
              />
              <TextField
                text={
                  "Receive updates on the latest news and exclusive offers directly to your inbox."
                }
                color={colors.blackColor}
                fontSize={14}
                fontWeight="500"
                alignSelf="center"
                marginLeft={6}
              />
            </View>
          </View>

          <FilledButton onPress={saveButtonHandler} title="Save Settings" />
        </ScrollView>
      </View>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 16,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  checkboxText: {
    fontSize: 14,
    color: "#333",
  },
});

export default NotificationSettings;
