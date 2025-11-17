import React from "react";
import { View, Modal, TouchableOpacity, StyleSheet } from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import TextField from "../customText/TextField";
import SmallButton from "../button/SmallButton";
import { colors } from "../../constants/colors";
import { dimensions } from "../../constants/dimenssions";

interface PaymentModalProps {
  visible: boolean;
  onClose: () => void;
  cardDetails: {
    brand: string;
    last_four: string;
    exp_month: string | number;
    exp_year: string | number;
  };
  charge: string | number;
  onDeleteCard: () => void;
  onEditCard: () => void;
  onPay: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  visible,
  onClose,
  cardDetails,
  charge,
  onDeleteCard,
  onEditCard,
  onPay,
}) => (
  <Modal
    animationType="slide"
    transparent
    visible={visible}
    onRequestClose={onClose}
  >
    <View style={styles.modalBackground}>
      <View style={styles.paymentMainContainer}>
        <TouchableOpacity
          style={{ alignSelf: "flex-end", marginBottom: 10 }}
          onPress={onClose}
        >
          <AntDesign name="closecircleo" size={24} color={colors.blackColor} />
        </TouchableOpacity>

        <View style={styles.cardContainer2}>
          <View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  backgroundColor: colors.visaColor,
                  padding: 5,
                  borderRadius: 4,
                }}
              >
                <TextField
                  text={`${cardDetails?.brand}`}
                  color={colors.primaryColor}
                  fontSize={dimensions.mediumFontSize}
                  fontWeight={"600"}
                />
              </View>

              <TextField
                text={`${cardDetails?.last_four}`}
                color={colors.blackColor}
                fontSize={dimensions.mediumFontSize}
                fontWeight={"600"}
                marginLeft={6}
              />
            </View>

            <TextField
              text={`Expiry ${cardDetails?.exp_month}/${cardDetails?.exp_year}`}
              color={colors.blackColor}
              fontSize={dimensions.mediumFontSize}
              fontWeight={"500"}
            />
          </View>
          <View style={styles.cardActions}>
            <TouchableOpacity style={{ marginRight: 8 }} onPress={onDeleteCard}>
              <AntDesign name="delete" size={18} color={colors.redError} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onEditCard}>
              <AntDesign name="edit" size={18} color={colors.blackColor} />
            </TouchableOpacity>
          </View>
        </View>

        <SmallButton title={`Pay $${charge}`} onPress={onPay} />
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  cardContainer2: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "80%",
  },
  paymentMainContainer: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 16,
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
});

export default PaymentModal;
