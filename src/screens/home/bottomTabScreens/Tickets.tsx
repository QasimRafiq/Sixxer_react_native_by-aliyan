import {
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { commonStyles } from "../../../commons/CommonStyle";
import CustomTable from "../../../components/customTable/CustomTable";
import SmallButton from "../../../components/button/SmallButton";

import CustomDropdown from "../../../components/customDropdown/CustomDropdown";
import { Searchbar } from "react-native-paper";
import { useSelector } from "react-redux";
import {
  createTicketService,
  ticketsService,
} from "../../../services/homeServices";
import LoadingModal from "../../../components/loaderModal/LoaderModal";
import { mappedTickets } from "../../../constants/dummyData";
import NormalText from "../../../components/customText/NormalText";
import { TextInput } from "react-native";
import { colors } from "../../../constants/colors";
import ImagePicker from "react-native-image-crop-picker";
import TextField from "../../../components/customText/TextField";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";

const type = 1;

const Tickets = () => {
  const authToken = useSelector((state: any) => state.auth.authToken);
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);

  const [selectedValue, setSelectedValue] = useState<string>("0");
  const [searchQuery, setSearchQuery] = useState("");
  const [ticketsData, setTicketsData] = useState<any>([]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("Support");
  const [selectedPriority, setSelectedPriority] = useState("Medium");
  const [chooseImage, setChooseImage] = useState<any>();

  const [subject, setSubject] = useState("");
  const [orderTransactionNumber, setOrderTransactionNumber] = useState("");
  const [message, setMessage] = useState("");

  ///
  const departmentOptions = [
    { label: "Sale", value: "1" },
    { label: "Support", value: "2" },
  ];
  ///
  const priorityOptions = [
    { label: "Low", value: "1" },
    { label: "Medium", value: "2" },
    { label: "High", value: "3" },
  ];
  ///
  const dropDownData = [
    { label: "All", value: "0" },
    { label: "Pending", value: "1" },
    { label: "Answered", value: "2" },
    { label: "Closed", value: "3" },
  ];
  ///
  const handleImagePick = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });
      const imageName = image.filename
        ? image.filename
        : image.path.substring(image.path.lastIndexOf("/") + 1);
      setChooseImage({
        name: imageName,
        uri: image?.path,
        mimeType: "image/jpg",
      });
      // Handle the picked image
    } catch (err) {
      if (ImagePicker.isCancel(err)) {
        console.log("User cancelled image picker");
      } else {
        console.log("ImagePicker Error: ", err);
      }
    }
  };
  ///
  const handleDropdownChange = async (item: {
    label: string;
    value: string;
  }) => {
    setSelectedValue(item.value);
    // Update the table data based on the selected value
    switch (item.value) {
      case "0":
        const response = await ticketsService(
          authToken,
          setIsLoading,
          item.value,
          type
        );
        setTicketsData(mappedTickets(response?.payload?.data) || []);

        break;
      case "1":
        {
          const response = await ticketsService(
            authToken,
            setIsLoading,
            item.value,
            type
          );
          setTicketsData(mappedTickets(response?.payload?.data) || []);
        }
        break;
      case "2":
        {
          const response = await ticketsService(
            authToken,
            setIsLoading,
            item.value,
            type
          );
          setTicketsData(mappedTickets(response?.payload?.data) || []);
        }
        break;
      case "3":
        {
          const response = await ticketsService(
            authToken,
            setIsLoading,
            item.value,
            type
          );
          setTicketsData(mappedTickets(response?.payload?.data) || []);
        }
        break;

      default:
        setTicketsData([]);
    }
  };
  ///
  useEffect(() => {
    ticketsFun();
  }, []);

  ///
  const ticketsFun = async () => {
    let ticketType = 1;

    const response = await ticketsService(
      authToken,
      setIsLoading,
      selectedValue,
      ticketType
    );

    setTicketsData(mappedTickets(response?.payload?.data, navigation) || []);
  };
  ///
  const headers = [
    "ID",
    "Subject",
    "Department",
    "Priority",
    "Opened",
    "Update",
    "Status",
    "Action",
  ];
  ///Ticket Submit
  const ticketSubmitHandler = async () => {
    const formData = new FormData();
    formData.append("subject", subject); // Add subject
    formData.append("department", selectedDepartment); // Add department (as string, you can change based on your type)
    formData.append("department_id", orderTransactionNumber); // Add department_id
    formData.append("priority", selectedPriority); // Add priority
    formData.append("message", message); // Add message
    formData.append("attachment", {
      // Add attachment
      uri: chooseImage.uri, // Replace with the actual URI of your file
      type: chooseImage.mimeType, // The file type, adjust based on your attachment
      name: chooseImage.name, // The file name
    });
    formData.append("type", "1");

    const response = await createTicketService(
      formData,
      type,
      authToken,
      setIsLoading
    );

    showMessage({
      message: `Ticket Confirmed!\nWe've got your request and will be in touch shortly.`,
      type: "success",
    });

    setSelectedDepartment("Support");
    setSelectedPriority("Support");
    setChooseImage("");
    setSubject("");
    setOrderTransactionNumber("");
    setMessage("");
    setModalVisible(false);
    ticketsFun();
  };

  /// Filter tickets based on search query
  const filteredTicketsData = ticketsData.filter((ticket: any) => {
    return ticket?.subject?.toLowerCase().includes(searchQuery.toLowerCase());
  });
  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <ScrollView>
        <View style={commonStyles.componentViewContainer}>
          <View style={styles.newTicketView}>
            <SmallButton
              title="+ New Ticket"
              onPress={() => setModalVisible(true)} // Show modal
              style={{ backgroundColor: colors.thirdColor }}
            />
          </View>
          <View style={styles.bottomViewContainer}>
            <Searchbar
              style={{ width: "55%", height: 40 }}
              inputStyle={{ paddingBottom: Platform.OS === "ios" ? 16 : 26 }}
              placeholder="Search"
              onChangeText={setSearchQuery}
              value={searchQuery}
            />
            <CustomDropdown
              width={"35%"}
              dropDownData={dropDownData}
              placeHolder={selectedValue}
              value={selectedValue}
              onFocus={() => console.log("Dropdown focused")}
              onBlur={() => console.log("Dropdown blurred")}
              onChange={handleDropdownChange}
              borderRadius={10}
            />
          </View>

          {filteredTicketsData?.length != 0 ? (
            <CustomTable
              headers={headers}
              data={filteredTicketsData}
              style={undefined}
            />
          ) : (
            <View style={commonStyles.emptyTableContainer}>
              <NormalText text="No data to show" />
            </View>
          )}

          {/* {ticketsData?.length != 0 ? (
            <CustomTable
              headers={headers}
              data={ticketsData}
              style={undefined}
            />
          ) : (
            <View style={commonStyles.emptyTableContainer}>
              <NormalText text="No data to show" />
            </View>
          )} */}
        </View>

        {/* Modal to Open New Ticket */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <TextField
                text={"Open Ticket"}
                color={colors.secondaryColor}
                fontSize={20}
                fontWeight="600"
                alignSelf="center"
                marginBottom={6}
              />

              {/* Subject Input */}
              <TextInput
                placeholder="Subject"
                placeholderTextColor={colors.lightGrayColor}
                style={styles.textInput}
                value={subject}
                onChangeText={setSubject}
              />

              {/* Order/Transaction Input */}
              <TextInput
                placeholder="Order / Transaction #"
                style={styles.textInput}
                placeholderTextColor={colors.lightGrayColor}
                value={orderTransactionNumber}
                onChangeText={setOrderTransactionNumber}
              />
              <View style={styles.dropdownContainer}>
                <CustomDropdown
                  title={`Department\n`}
                  dropDownData={departmentOptions}
                  placeHolder={selectedDepartment}
                  value={selectedDepartment}
                  onChange={(item) => setSelectedDepartment(item.value)}
                  width="100%"
                />
                <CustomDropdown
                  title={`\nPriority\n`}
                  dropDownData={priorityOptions}
                  placeHolder={selectedPriority}
                  value={selectedPriority}
                  onChange={(item) => setSelectedPriority(item.value)}
                  width="100%"
                />
              </View>
              {/* Message Input */}
              <TextInput
                placeholder="Message"
                placeholderTextColor={colors.lightGrayColor}
                style={[
                  styles.textInput,
                  { height: 100, textAlignVertical: "top" },
                ]}
                multiline
                value={message}
                onChangeText={setMessage}
              />
              <SmallButton
                onPress={handleImagePick}
                title={
                  chooseImage
                    ? chooseImage.name.length > 16
                      ? `${chooseImage.name.substring(0, 13)}...`
                      : chooseImage.name
                    : "Choose file"
                }
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: colors.thirdColor,
                }}
              />

              <View style={styles.buttonContainer}>
                <SmallButton
                  title="Cancel"
                  onPress={() => {
                    // Handle submission logic
                    setModalVisible(false);
                  }}
                  titleColor={colors.blackColor}
                  style={{
                    backgroundColor: colors.primaryColor,
                    borderWidth: 0.5,
                  }}
                />
                <SmallButton title="Submit" onPress={ticketSubmitHandler} />
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default Tickets;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // For a dimmed background
  },
  modalView: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  textInput: {
    width: "100%",
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  dropdownContainer: {
    width: "100%",
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  closeButton: {
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 5,
  },
  textStyle: {
    color: "white",
    textAlign: "center",
  },
  bottomViewContainer: {
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  newTicketView: {
    width: "40%",
    alignSelf: "flex-end",
  },
});
