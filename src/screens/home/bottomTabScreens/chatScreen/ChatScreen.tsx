import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  Linking,
} from "react-native";
import { commonStyles } from "../../../../commons/CommonStyle";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import TextField from "../../../../components/customText/TextField";
import { colors } from "../../../../constants/colors";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useRoute } from "@react-navigation/native";
import {
  chatTicketService,
  replyTicketService,
} from "../../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";
import ImagePicker from "react-native-image-crop-picker";

const ChatScreen = () => {
  const routes = useRoute<any>();
  const { ticketId } = routes?.params;
  const authToken = useSelector((state: any) => state.auth.authToken);
  const { userProfileData } = useSelector((state: any) => state?.home);

  const [messages, setMessages] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [messageScreenData, setMessageScreenData] = useState<any>(null); // Initialize as null
  const [chooseImage, setChooseImage] = useState<any>();

  useEffect(() => {
    chatTicketFun();
  }, []);

  const chatTicketFun = async () => {
    const response = await chatTicketService(
      userProfileData?.id,
      ticketId,
      authToken,
      setIsLoading
    );

    // Set the ticket data from API response
    const ticketData = response?.payload;
    setMessageScreenData(ticketData);
    // Set the messages from the replies array
    const formattedMessages =
      ticketData?.replies?.map((reply: any) => ({
        id: reply.id.toString(),
        name: reply?.user?.name, // Assuming the reply object has a name field
        message: reply.message,
        date: new Date(reply.created_at).toLocaleString(),
        imageUrl: reply?.attachment?.name || "",
      })) || [];
    setMessages(formattedMessages);
  };

  ///
  const imagePressHandler = (imageUrl: any) => {
    Linking.openURL(imageUrl).catch((err) =>
      console.error("Couldn't load page", err)
    );
  };
  ///
  const handleImagePick = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });
      setChooseImage({
        name: image?.filename,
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
  const handleSendMessage = async () => {
    if (newMessage.trim()) {
      const newChat = {
        id: Date.now().toString(),
        name: "You", // Static user for this example
        message: newMessage,
        date: new Date().toLocaleTimeString(), // Current time for message
      };

      // Create a FormData instance
      const formData = new FormData();
      formData.append("message", newChat.message);

      // Append the attachment if available
      if (chooseImage) {
        formData.append("attachment", {
          uri: chooseImage.uri,
          name: chooseImage.name,
          type: chooseImage.mimeType, // e.g., 'image/jpeg'
        });
      }

      // Assuming replyTicketService accepts FormData
      const response = await replyTicketService(
        formData, // Send FormData instead of newChat object
        ticketId,
        authToken,
        setIsLoading
      );

      // Add the new chat message to the UI
      setMessages([...messages, newChat]);
      setNewMessage("");
      setChooseImage("");
      chatTicketFun();
    }
  };

  const renderMessage = ({ item }) => (
    <View style={styles.messageContainer}>
      <Text style={styles.nameText}>{item?.name}</Text>
      <Text style={styles.messageText}>{item.message}</Text>
      {item.imageUrl && (
        <Text
          style={[
            styles.messageText,
            { textDecorationLine: "underline", color: "blue" },
          ]}
        >
          {item.imageUrl}
        </Text>
      )}
      <Text style={styles.dateText}>{item.date}</Text>
    </View>
  );
  const renderHeader = () => {
    if (!messageScreenData) return null; // Wait for data

    return (
      <View
        style={[
          commonStyles.emptyTableContainer,
          {
            alignItems: "flex-start",
            paddingHorizontal: 10,
            borderWidth: 0.5,
            borderRadius: 8,
          },
        ]}
      >
        <TextField
          text={`ID ${messageScreenData?.uid || ""}`}
          color={colors.secondaryColor}
          fontSize={20}
          fontWeight="600"
        />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Status</Text>
          <Text style={styles.statusText}>{messageScreenData?.status}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Priority</Text>
          <Text style={styles.infoText}>{messageScreenData?.priority}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Department</Text>
          <Text style={styles.infoText}>{messageScreenData?.department}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Submission Date</Text>
          <Text style={styles.infoText}>
            {new Date(messageScreenData?.created_at).toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.attachmentRow}>
          <Text style={styles.infoLabel}>Attachments</Text>
          {messageScreenData?.attachment?.name && (
            <TouchableOpacity
              onPress={() =>
                imagePressHandler(messageScreenData?.attachment?.original_url)
              }
            >
              <Text style={[styles.attachmentText, { color: "blue" }]}>
                {messageScreenData?.attachment?.name}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="ChatScreen" showBackButton={true} />
      <View style={commonStyles.componentViewContainer}>
        <TextField
          text={"Ticket Reply"}
          color={colors.secondaryColor}
          fontSize={20}
          fontWeight="700"
        />
        <FlatList
          data={messages}
          ListHeaderComponent={renderHeader}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={styles.chatList}
        />

        {/* Message input area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={newMessage}
            onChangeText={setNewMessage}
            placeholder="Type your message here..."
          />
          <TouchableOpacity onPress={handleImagePick}>
            {chooseImage ? (
              <MaterialIcons
                name="upload-file"
                color={colors.blackColor}
                size={26}
              />
            ) : (
              <MaterialIcons
                name="attach-file"
                color={colors.blackColor}
                size={26}
              />
            )}
          </TouchableOpacity>

          {/* Red cross to clear image */}
          {chooseImage && (
            <TouchableOpacity onPress={() => setChooseImage("")}>
              <MaterialIcons name="cancel" color="red" size={26} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleSendMessage}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  chatList: {
    flex: 1,
    marginVertical: 10,
  },
  messageContainer: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#f1f1f1",
    borderRadius: 5,
  },
  nameText: {
    fontWeight: "bold",
  },
  messageText: {
    marginVertical: 5,
  },
  dateText: {
    fontSize: 12,
    color: "#888",
    alignSelf: "flex-end",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  textInput: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  submitButton: {
    backgroundColor: colors.secondaryColor,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  submitButtonText: {
    color: colors.primaryColor,
  },

  ticketId: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
    width: "100%",
  },
  infoLabel: {
    fontSize: 14,
    color: "#333",
  },
  infoText: {
    fontSize: 14,
    fontWeight: "600",
  },
  statusText: {
    fontSize: 14,
    backgroundColor: "#FFFBCC",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
    fontWeight: "600",
    color: "#8A6D3B",
  },
  attachmentRow: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
  },
  attachmentText: {
    fontSize: 14,
    color: "#007bff",
    marginTop: 5,
  },
});
