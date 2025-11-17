import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { commonStyles } from "../../../../commons/CommonStyle";
import { stings } from "../../../../constants/stings";
import { notificationsData } from "../../../../constants/dummyData";
import { colors } from "../../../../constants/colors";
import { dimensions } from "../../../../constants/dimenssions";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import TextField from "../../../../components/customText/TextField";
import NotificationCard from "../../../../components/notificationCard/NotificationCard";

const Notification = () => {
  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="Notifications" showBackButton={true} />
      <View style={styles.container}>
        <FlatList
          ListHeaderComponent={() => (
            <>
              <View style={styles.headerContainer}>
                <TextField
                  text={stings.recent_activities}
                  color={colors.blackColor}
                  fontSize={dimensions.mediumFontSize}
                  fontWeight="600"
                  lineHeight={dimensions.mediumLineHeight}
                  marginBottom={dimensions.mediumMargin}
                />
                <TouchableOpacity
                  // onPress={readAllPressHandler}
                  style={styles.button}
                >
                  <TextField
                    text={stings.read_all}
                    color={colors.primaryColor}
                    fontSize={dimensions.mediumFontSize}
                    fontWeight="600"
                    lineHeight={dimensions.mediumLineHeight}
                  />
                </TouchableOpacity>
              </View>
              <View
                style={[commonStyles.horizontalLine, { marginBottom: 8 }]}
              />
            </>
          )}
          data={notificationsData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NotificationCard
              read={item?.read}
              userIcon={item.userIcon}
              userName={item.userName}
              notificationName={item.notificationName}
              timeElapsed={item.timeElapsed}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    padding: dimensions.smallPadding,
    backgroundColor: colors.secondaryColor,
    marginBottom: dimensions.smallMargin,
    borderRadius: dimensions.smallBorderRadius,
  },
});
