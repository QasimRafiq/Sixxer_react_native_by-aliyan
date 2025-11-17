import {
  Image,
  SafeAreaView,
  StyleSheet,
  View,
  TouchableOpacity,
} from "react-native";
import React from "react";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import { commonStyles } from "../../../../commons/CommonStyle";
import { IMAGES } from "../../../../assets/images";
import NormalText from "../../../../components/customText/NormalText";
import { colors } from "../../../../constants/colors";
import { dimensions } from "../../../../constants/dimenssions";
import Entypo from "react-native-vector-icons/Entypo";
import TextField from "../../../../components/customText/TextField";
import { appRoutes } from "../../../../constants/routes";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

const Profile = () => {
  const navigation = useNavigation<any>();
  const { userProfileData } = useSelector((state: any) => state?.home);

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="Profile" showBackButton={true} />
      <View style={commonStyles.componentViewContainer}>
        <View style={styles.profileCard}>
          <Image
            source={IMAGES.dummyProfile}
            style={styles.profileImage}
            resizeMode="contain"
          />
          <NormalText text={`Name: ${userProfileData?.name}`} />
          <NormalText text={`Email: ${userProfileData?.email}`} />
          <NormalText text={`Timezone: Asia/Karachi (GMT+5)`} />

          <TouchableOpacity
            onPress={() => navigation.navigate(appRoutes.editProfile)}
            style={styles.editButton}
          >
            <TextField
              text={"Edit Profile"}
              color={colors.primaryColor}
              fontSize={16}
              fontWeight="600"
              alignSelf="center"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate(appRoutes.notificationSettings)}
            style={styles.actionButton}
          >
            <Entypo name="bell" color={colors.primaryColor} size={20} />

            <TextField
              text={"Notification"}
              color={colors.primaryColor}
              fontSize={16}
              fontWeight="600"
              alignSelf="center"
              marginLeft={6}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate(appRoutes.billing)}
            style={styles.actionButton}
          >
            <Entypo name="credit-card" color={colors.primaryColor} size={20} />
            <TextField
              text={"Billing"}
              color={colors.primaryColor}
              fontSize={16}
              fontWeight="600"
              alignSelf="center"
              marginLeft={6}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  profileContainer: {
    // flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  profileCard: {
    backgroundColor: colors.primaryColor,
    padding: dimensions.mediumPadding,
    borderRadius: dimensions.smallBorderRadius,
    alignItems: "center",
    width: "90%",
    marginBottom: dimensions.mediumMargin,
    alignSelf: "center",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: dimensions.smallMargin,
  },
  profileText: {
    marginVertical: 5,
    fontSize: dimensions.mediumFontSize,
  },
  editButton: {
    backgroundColor: colors.thirdColor,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
    marginTop: dimensions.mediumMargin,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    alignSelf: "center",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.thirdColor,
    padding: dimensions.mediumPadding,
    borderRadius: dimensions.smallBorderRadius,
    width: "48%",
  },
});
