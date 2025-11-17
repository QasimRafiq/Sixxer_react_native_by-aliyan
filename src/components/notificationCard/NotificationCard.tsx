import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { colors } from "../../constants/colors";
import TextField from "../customText/TextField";

const NotificationCard = ({
  userIcon,
  userName,
  notificationName,
  timeElapsed,
  read,
}) => (
  <TouchableOpacity
    style={[
      styles.cardContainer,
      { backgroundColor: read ? colors.grayColor : colors.primaryColor },
    ]}
  >
    <Text style={styles.userName}>{userIcon}</Text>
    <View style={styles.notificationInfo}>
      <TextField
        text={userName}
        color={colors.blackColor}
        fontSize={16}
        fontWeight="400"
        // lineHeight={28}
      />

      <TextField
        text={notificationName}
        color={colors.blackColor}
        fontSize={14}
        fontWeight="400"
        // lineHeight={28}
      />
      <TextField
        text={timeElapsed}
        color={colors.darkGray}
        fontSize={12}
        fontWeight="400"
        // lineHeight={28}
      />
    </View>
  </TouchableOpacity>
);

export default NotificationCard;

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    padding: 12,
    borderRadius: 15,
    borderWidth: 0.5,
  },
  userIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
  },
  notificationInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  userName: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  notificationName: {
    fontSize: 14,
    marginBottom: 4,
  },
  timeElapsed: {
    fontSize: 12,
    color: "gray",
  },
});
