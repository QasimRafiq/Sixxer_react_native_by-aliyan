import React, { useState, useEffect } from "react";
import { SafeAreaView, StyleSheet, View, TextInput, Alert } from "react-native";
import CustomHeader from "../../../../components/customHeader/CustomHeader";
import { commonStyles } from "../../../../commons/CommonStyle";
import CustomDropdown from "../../../../components/customDropdown/CustomDropdown";
import { colors } from "../../../../constants/colors";
import SmallButton from "../../../../components/button/SmallButton";
import NormalText from "../../../../components/customText/NormalText";
import SmallText from "../../../../components/customText/SmallText";
import TextField from "../../../../components/customText/TextField";
import {
  applyCouponService,
  categoriesService,
  createOrderService,
  deletePaymentMethodService,
  getPaymentMethodService,
  purchaseService,
} from "../../../../services/homeServices";
import { useSelector } from "react-redux";
import LoadingModal from "../../../../components/loaderModal/LoaderModal";
import { showMessage } from "react-native-flash-message";
import CustomCheckbox from "../../../../components/customCheckBox/CustomCheckbox";
import { dimensions } from "../../../../constants/dimenssions";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SvgXml } from "react-native-svg";
import { appRoutes } from "../../../../constants/routes";
import { useNavigation } from "@react-navigation/native";
import PaymentModal from "../../../../components/customModals/PaymentModal";
import PlaceOrderModal from "../../../../components/customModals/PlaceOrderModal";

const NewOrder = () => {
  const navigation = useNavigation<any>();
  const authToken = useSelector((state: any) => state.auth.authToken);
  const { userProfileData } = useSelector((state: any) => state?.home);
  // State variables
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [charge, setCharge] = useState<any>(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCopenClicked, setIsCopenClicked] = useState(false);
  const [addonCheckBox, setAddonCheckBox] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponCodeError, setCouponCodeError] = useState("");
  const [categoryData, setCategoryData] = useState([]);
  const [filteredServices, setFilteredServices] = useState<any>([]);
  const [pricePerUnit, setPricePerUnit] = useState<number>(0);
  //Min Max states
  const [minValue, setMinValue] = useState<number>(0);
  const [maxValue, setMaxValue] = useState<number>(0);
  const [serviceName, setServiceName] = useState("");
  //addOn States
  const [addonVisible, setAddonVisible] = useState(false);
  const [addonCheckText, setAddonCheckText] = useState("");
  const [addonQuantity, setAddonQuantity] = useState("");

  const [catIconValue, setCatIconValue] = useState(null);

  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);
  const [cardDetails, setCardDetails] = useState<any>({});

  /// ======>>Functions
  useEffect(() => {
    categoriesFun();
    paymentDataGet();
  }, []);
  // Update charge whenever selectedService or quantity changes
  useEffect(() => {
    if (pricePerUnit && quantity) {
      const totalCharge = Number(quantity) * pricePerUnit;
      setCharge(totalCharge.toFixed(2));
    } else {
      setCharge("0.00"); // Ensures proper formatting with two decimal places
    }
  }, [selectedService, quantity, pricePerUnit]);
  //
  const paymentDataGet = async () => {
    const response = await getPaymentMethodService(authToken, setIsLoading);
    setCardDetails(response?.payload?.method);
  };
  // Function to extract price from cost_display
  const extractPriceFromCostDisplay = (costDisplay: string) => {
    // Assuming cost_display is in the format "$0.00"
    const match = costDisplay.match(/^\$([\d.]+)$/);
    return match ? parseFloat(match[1]) : 0;
  };
  //
  const categoriesFun = async () => {
    const payload = {
      authToken,
      setIsLoading,
    };
    const response = await categoriesService(payload);

    const transformedCategoriesData = response.payload.map((category: any) => ({
      label: category?.name,
      value: category?.id?.toString(),
      icon: category?.icon,
      services:
        category?.services.map((service: any) => ({
          ...service,
          pricePerUnit: extractPriceFromCostDisplay(service.cost_display),
          min: service.min, // Include min value
          max: service.max, // Include max value
        })) || [],
    }));
    setCategoryData(transformedCategoriesData);
  };

  //
  const handleCategoryDropdownChange = (category: any) => {
    setCatIconValue(category.icon);
    setSelectedCategory(category.value);
    // Find the selected category and get its services
    const selectedCategoryData: any = categoryData.find(
      (cat: any) => cat.value === category.value
    );
    if (selectedCategoryData) {
      setFilteredServices(selectedCategoryData.services);
    } else {
      setFilteredServices([]);
    }
  };
  //
  const handleServiceDropdownChange = (item: {
    label: string;
    value: string;
  }) => {
    setSelectedService(item.value);
    // Find the selected service from filteredServices
    const selectedServiceData = filteredServices.find(
      (service: any) => service.id.toString() === item.value
    );

    setServiceName(selectedServiceData?.name);
    // Set the selected service in state
    setSelectedService(item.value);
    if (selectedServiceData?.name === "Facebook Likes") {
      setAddonVisible(true);
      setAddonCheckText("Facebook Followers");
    } else if (selectedServiceData?.name === "YouTube Views") {
      setAddonVisible(true);
      setAddonCheckText("YouTube Subscribers");
    } else {
      setAddonVisible(false);
      setAddonCheckText("");
    }
    // Set the price per unit (or default to 0 if not found)
    setPricePerUnit(selectedServiceData ? selectedServiceData.pricePerUnit : 0);

    // Calculate the min and max for the selected service
    if (selectedServiceData) {
      setMinValue(selectedServiceData.min);
      setMaxValue(selectedServiceData.max);
    } else {
      // Reset min and max if no service is selected
      setMinValue(0);
      setMaxValue(0);
    }
  };

  // Handler for resetting the form
  const handleReset = () => {
    // setSelectedCategory("");
    // setSelectedService("");
    setLink("");
    setQuantity("");
    setCharge("0.00");
    setNotes("");
    // setCatIconValue(null);
  };

  // Handler for submitting the form
  const handleSubmit = () => {
    if (!selectedService || !link || !quantity) {
      showMessage({
        message: "Please fill all the fields",
        type: "warning",
      });
      return;
    }
    setModalVisible(true);
  };
  ///
  const handleClickCoupon = () => {
    setIsCopenClicked(!isCopenClicked);
  };
  ///
  const handlePlaceOrder = async () => {
    const payload = {
      category_id: selectedCategory,
      service_id: selectedService,
      cost: 0,
      cash: 0,
      url: link,
      quantity: quantity,
      notes: notes,
      addons: [],
      coupon_id: "",
    };

    const response = await createOrderService(payload, authToken, setIsLoading);
    if (response) {
      showMessage({
        message:
          "Order Confirmed! 🎉\nYour order has been submitted and will be processed within a few hours. Keep an eye on your email for updates.",
        type: "success",
        duration: 5000,
      });
      setModalVisible(false);
      setSelectedCategory("");
      setSelectedService("");
      setLink("");
      setQuantity("");
      setCharge(0);
      setNotes("");
    }
  };
  // apply coupon
  const applyCouponHandler = async () => {
    if (!couponCode) {
      setCouponCodeError("Add coupon code");
      return;
    }
    const response = await applyCouponService(
      couponCode,
      authToken,
      setCouponCodeError,
      setIsLoading
    );
    if (response) {
      setCouponCodeError("");
    }
  };

  //
  const handleDeleteCard = async () => {
    Alert.alert(
      "Delete Card", // Title of the alert
      "Are you sure you want to delete this card?", // Message
      [
        {
          text: "Cancel", // Text for the cancel button
          style: "cancel", // Type of the button (this one just closes the alert)
        },
        {
          text: "Delete", // Text for the delete button
          onPress: async () => {
            // If "Delete" is pressed, proceed with the deletion
            const response = await deletePaymentMethodService(
              authToken,
              setIsLoading
            );
            paymentDataGet();
            if (response) {
              showMessage({
                message: "Card deleted successfully",
                type: "success",
              });
            }
          },
          style: "destructive", // Optional: makes the button look like a destructive action (iOS only)
        },
      ],
      { cancelable: true } // Allows alert to be dismissed by clicking outside of it
    );
  };
  const handleEditCard = () => {
    navigation.navigate(appRoutes.billing);
    setIsPaymentModalVisible(false);
  };
  //purchase order
  const payButtonHandlerOrder = async () => {
    const payload = {
      cash: charge,
      paymentMethodID: cardDetails.id,
    };
    const response = await purchaseService(payload, authToken, setIsLoading);
    console.log(response);
    if (response) {
      showMessage({
        message:
          "Order Confirmed! 🎉\nYour order has been submitted and will be processed within a few hours. Keep an eye on your email for updates.",
        type: "success",
        duration: 5000,
      });
      setIsPaymentModalVisible(false);
      setModalVisible(false);
      setSelectedCategory("");
      setSelectedService("");
      setLink("");
      setQuantity("");
      setCharge(0);
      setNotes("");
    }
  };

  return (
    <SafeAreaView style={commonStyles.safeAreaContainer}>
      <CustomHeader title="New Order" showBackButton={true} />
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: dimensions.mediumPadding,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Service Dropdown */}
        <TextField
          text={"Configure Your Order"}
          color={colors.secondaryColor}
          fontSize={20}
          fontWeight="600"
          marginBottom={8}
        />

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View
            style={[
              styles.inputContainer,
              {
                width: "48%",
              },
            ]}
          >
            <NormalText text={"Category"} />

            <CustomDropdown
              renderLeftIcon={() =>
                catIconValue ? (
                  <SvgXml
                    xml={catIconValue}
                    width={20}
                    height={20}
                    style={{ marginRight: 4 }}
                    color={colors.blackColor}
                  />
                ) : null
              }
              renderItem={(item: any) => (
                <View style={{ flexDirection: "row", margin: 4 }}>
                  <SvgXml
                    xml={item.icon}
                    width={22}
                    height={22}
                    color={colors.blackColor}
                  />
                  <TextField
                    text={item?.label}
                    color={colors.blackColor}
                    fontSize={16}
                    fontWeight="500"
                    marginLeft={8}
                  />
                </View>
              )}
              dropDownData={categoryData}
              placeHolder="Pick a category"
              value={selectedCategory}
              onChange={handleCategoryDropdownChange}
              borderRadius={5}
              width={"100%"}
            />
          </View>
          <View
            style={[
              styles.inputContainer,
              {
                width: "48%",
              },
            ]}
          >
            <NormalText text={"Service"} />

            <CustomDropdown
              dropDownData={filteredServices.map((category: any) => ({
                label: category?.name,
                value: category?.id.toString(),
                services: category?.services || [], // Include services here if available
              }))}
              placeHolder="Pick a service"
              value={selectedService}
              onChange={handleServiceDropdownChange}
              borderRadius={5}
              width={"100%"}
            />
          </View>
        </View>

        {/* Link Input */}
        <View style={styles.inputContainer}>
          <NormalText text={"Link"} marginTop={-4} />
          <TextInput
            style={styles.input}
            placeholder="Enter URL"
            value={link}
            onChangeText={setLink}
          />
        </View>

        {/* Charge Display */}
        <View
          style={[
            styles.inputContainer,
            { flexDirection: "row", justifyContent: "space-between" },
          ]}
        >
          <NormalText text={"Charge"} marginTop={-4} />
          <NormalText
            text={`$${charge}`}
            marginTop={-4}
            color={colors.secondaryColor}
          />
        </View>

        {/* Quantity Input */}
        <View style={styles.inputContainer}>
          <NormalText text={"Quantity"} marginTop={-4} />

          <TextInput
            style={styles.input}
            placeholder="Enter Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />
          <SmallText text={`Min ${minValue} - Max ${maxValue}`} />
        </View>
        <NormalText text={"Notes"} marginTop={-4} />

        <TextInput
          style={styles.input}
          placeholder="Let us know if you have anything specific instructions for this order."
          value={notes}
          onChangeText={setNotes}
          multiline={true}
        />

        {addonVisible && (
          <>
            <NormalText
              text={`Service Addons\nGet discount on adding more services!`}
            />
            <View style={{ flexDirection: "row" }}>
              <CustomCheckbox
                checked={addonCheckBox}
                onToggle={() => setAddonCheckBox(!addonCheckBox)}
                label={addonCheckText}
                color={colors.secondaryColor}
                size={24}
              />
            </View>
          </>
        )}

        {addonCheckBox && (
          <View
            style={[styles.inputContainer, { marginTop: 8, marginBottom: 0 }]}
          >
            <NormalText text={"Quantity"} marginTop={-4} />

            <TextInput
              style={styles.input}
              placeholder="Enter Quantity"
              value={addonQuantity}
              onChangeText={setAddonQuantity}
              keyboardType="numeric"
            />
            <SmallText text={`Min ${minValue} - Max ${maxValue}`} />
          </View>
        )}
        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <SmallButton
            onPress={handleReset}
            title={"Reset"}
            titleColor={colors.blackColor}
            style={{
              width: "48%",
              backgroundColor: colors.primaryColor,
              borderWidth: 0.5,
            }}
          />

          <SmallButton
            onPress={handleSubmit}
            title={"Submit"}
            style={{
              width: "48%",
            }}
          />
        </View>
      </KeyboardAwareScrollView>
      {/* place order modal  */}
      <PlaceOrderModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        serviceName={serviceName}
        quantity={quantity}
        charge={charge}
        userCredits={userProfileData?.cash_display}
        isCouponVisible={isCopenClicked}
        couponCode={couponCode}
        couponError={couponCodeError}
        onCouponChange={setCouponCode}
        onApplyCoupon={applyCouponHandler}
        onToggleCoupon={() => setIsCopenClicked(!isCopenClicked)}
        onPlaceOrder={() => {
          setModalVisible(false);
          setIsPaymentModalVisible(true);
        }}
      />
      {/* payment modal  */}
      <PaymentModal
        visible={isPaymentModalVisible}
        onClose={() => setIsPaymentModalVisible(false)}
        cardDetails={cardDetails}
        charge="50"
        onDeleteCard={handleDeleteCard}
        onEditCard={handleEditCard}
        onPay={payButtonHandlerOrder}
      />
      <LoadingModal loadinModal={isLoading} />
    </SafeAreaView>
  );
};

export default NewOrder;

const styles = StyleSheet.create({
  inputContainer: {
    marginBottom: 16,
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
    marginTop: 20,
  },
});
