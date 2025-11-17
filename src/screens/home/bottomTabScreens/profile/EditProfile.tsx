import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native";
import { commonStyles } from "../../../../commons/CommonStyle";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import { IMAGES } from "../../../../assets/images";
import { ScrollView } from "react-native";
import { colors } from "../../../../constants/colors";
import SmallButton from "../../../../components/button/SmallButton";
import { useDispatch, useSelector } from "react-redux";
import { editProfileService } from "../../../../services/homeServices";
import { setUserProfileData } from "../../../../redux/slices/homeSlice";
import { useNavigation } from "@react-navigation/native";
import { showMessage } from "react-native-flash-message";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";

const EditProfile = () => {
  const navigation = useNavigation<any>();
  const { userProfileData } = useSelector((state: any) => state?.home);
  const authToken = useSelector((state: any) => state.auth.authToken);
  const dispatch = useDispatch();
  // State for form inputs
  const [fullName, setFullName] = useState(userProfileData?.name);
  const [email, setEmail] = useState(userProfileData?.email);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [timezone, setTimezone] = useState("Asia/Karachi (GMT+5)");
  const [isLoading, setIsLoading] = useState(false);

  // Save Button handler
  const handleSave = async () => {
    if (!fullName) {
      showMessage({
        message: "Enter the name",
        type: "danger",
      });
      return;
    }

    const payload = {
      id: userProfileData.id,
      name: fullName,
      password: newPassword,
      password_confirmation: confirmPassword,
      _method: "put",
    };
    const response = await editProfileService(payload, authToken, setIsLoading);
    dispatch(setUserProfileData(response?.payload));
    showMessage({
      message: "Profile updated successfully",
      type: "success",
    });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="Edit Profile" showBackButton={true} />
      <ScrollView>
        <View style={commonStyles.componentViewContainer}>
          {/* Profile Photo */}
          <TouchableOpacity style={styles.profilePhotoContainer}>
            <Image
              style={styles.profilePhoto}
              source={IMAGES.dummyProfile} // Placeholder URL
            />
            <Text style={styles.profilePhotoText}>Change Profile Photo</Text>
          </TouchableOpacity>

          {/* Full Name */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              editable={false}
            />
          </View>

          {/* New Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>New Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter new password"
              secureTextEntry={true}
              value={newPassword}
              onChangeText={setNewPassword}
            />
          </View>

          {/* Confirm Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Confirm new password"
              secureTextEntry={true}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          {/* Timezone */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Timezone</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your timezone"
              value={timezone}
              onChangeText={setTimezone}
              editable={false}
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <SmallButton
              onPress={() => navigation.goBack()}
              title={"Back"}
              titleColor={colors.blackColor}
              style={{
                width: "48%",
                backgroundColor: colors.primaryColor,
                borderWidth: 0.5,
              }}
            />

            <SmallButton
              onPress={handleSave}
              title={"Save"}
              style={{
                width: "48%",
              }}
            />
          </View>
        </View>
      </ScrollView>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  profilePhotoContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#ccc", // Placeholder background
  },
  profilePhotoText: {
    marginTop: 10,
    color: colors.secondaryColor,
    fontSize: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 5,
    color: "#555",
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
