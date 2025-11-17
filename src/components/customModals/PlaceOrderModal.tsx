import React from "react";
import {
  View,
  Modal,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import TextField from "../customText/TextField";
import SmallButton from "../button/SmallButton";

interface PlaceOrderModalProps {
  visible: boolean;
  onClose: () => void;
  serviceName: string;
  quantity: string | number;
  charge: string | number;
  userCredits: string | number;
  isCouponVisible: boolean;
  couponCode: string;
  couponError: string;
  onCouponChange: (text: string) => void;
  onApplyCoupon: () => void;
  onToggleCoupon: () => void;
  onPlaceOrder: () => void;
}

const PlaceOrderModal: React.FC<PlaceOrderModalProps> = ({
  visible,
  onClose,
  serviceName,
  quantity,
  charge,
  userCredits,
  isCouponVisible,
  couponCode,
  couponError,
  onCouponChange,
  onApplyCoupon,
  onToggleCoupon,
  onPlaceOrder,
}) => (
  <Modal
    animationType="slide"
    transparent
    visible={visible}
    onRequestClose={onClose}
  >
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <TouchableOpacity
          style={{ position: "absolute", right: 10, top: 10 }}
          onPress={onClose}
        >
          <AntDesign name="closecircleo" size={24} color="black" />
        </TouchableOpacity>

        <TextField
          text="Order Summary"
          fontSize={18}
          fontWeight="600"
          alignSelf="center"
        />

        <View style={styles.modalRow}>
          <TextField text={serviceName} fontWeight="500" />
          <TextField text={quantity.toString()} fontWeight="500" />
        </View>

        <View style={styles.modalRow}>
          <TextField text="Total Amount" fontWeight="500" />
          <TextField text={`$${charge}`} fontWeight="500" />
        </View>

        <View style={styles.modalRow}>
          <TextField text="Available Credits" fontWeight="500" />
          <TextField text={userCredits.toString()} fontWeight="500" />
        </View>

        {isCouponVisible ? (
          <>
            {couponError && (
              <TextField text={couponError} color="red" fontSize={14} />
            )}
            <View style={styles.couponCodeContainer}>
              <TextInput
                placeholder="Enter Code"
                style={styles.codeInput}
                value={couponCode}
                onChangeText={onCouponChange}
              />
              <TouchableOpacity style={styles.applyBtn} onPress={onApplyCoupon}>
                <TextField text="Apply" fontWeight="bold" />
              </TouchableOpacity>
              <TouchableOpacity onPress={onToggleCoupon}>
                <TextField text=" X" color="red" fontWeight="bold" />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <TouchableOpacity onPress={onToggleCoupon}>
            <TextField
              text="Apply Coupon"
              color="blue"
              textDecorationLine="underline"
            />
          </TouchableOpacity>
        )}

        <SmallButton title="Place Order" onPress={onPlaceOrder} />
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  couponCodeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  codeInput: {
    flex: 1,
    borderWidth: 1,
    padding: 8,
    borderRadius: 6,
    marginRight: 10,
  },
  applyBtn: {
    backgroundColor: "#dff0d8",
    padding: 8,
    borderRadius: 6,
  },
});
export default PlaceOrderModal;
