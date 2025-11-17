import { TouchableOpacity, View } from "react-native";
import { colors } from "./colors";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Text } from "react-native";
import { appRoutes } from "./routes";
import { SvgXml } from "react-native-svg";

export const rawHtml = "<li>5% Discount on every order</li>";

export const mappedTickets = (array?: any, navigation?: any) =>
  array?.map((ticket: any) => ({
    id: ticket?.uid, // Ticket ID
    subject: ticket?.subject, // Ticket subject
    department: ticket?.department, // Ticket department
    priority: ticket.priority, // Ticket priority
    opened: new Date(ticket.created_at).toLocaleDateString(), // Format date
    update: new Date(ticket.updated_at).toLocaleDateString(), // Format date
    status: ticket.status, // Ticket status
    action: (
      <TouchableOpacity
        style={{
          backgroundColor: colors.secondaryColor,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          padding: 4,
          marginTop: -8,
        }}
        onPress={() =>
          navigation.navigate(appRoutes.chatScreen, { ticketId: ticket?.id })
        }
      >
        <Text style={{ color: colors.primaryColor }}>Reply</Text>
      </TouchableOpacity>
    ),
  }));

///
export const mappedQuotes = (array?: any, navigation?: any) =>
  array?.map((ticket: any) => ({
    id: ticket?.uid, // Ticket ID
    subject: ticket?.subject, // Ticket subject

    opened: new Date(ticket.created_at).toLocaleDateString(), // Format date
    update: new Date(ticket.updated_at).toLocaleDateString(), // Format date
    status: ticket.status, // Ticket status
    action: (
      <TouchableOpacity
        style={{
          backgroundColor: colors.secondaryColor,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          padding: 4,
          marginTop: -8,
        }}
        onPress={() =>
          navigation?.navigate(appRoutes.chatScreen, { ticketId: ticket?.id })
        }
      >
        <Text style={{ color: colors.primaryColor }}>Reply</Text>
      </TouchableOpacity>
    ),
  }));
///
export const mappedOrders = (array: any) =>
  array?.map((orders: any) => ({
    id: orders?.uid, // orders ID
    date: new Date(orders.created_at).toLocaleDateString(), // Format date
    orderDetails: `${orders?.service?.name}\n${orders?.url}`, // orders department
    quantity: orders?.quantity, // orders subject
    cost: orders?.cost_display, // orders priority
    count: orders?.start_count, // orders priority
    status: orders.status, // Ticket status
    action: (
      <TouchableOpacity>
        <Text style={{ color: colors.blackColor, marginTop: 6 }}>
          Open Ticket
        </Text>
      </TouchableOpacity>
    ),
  }));
///
export const mappedDashboardOrdersTableData = (array: any) =>
  array?.map((orders: any) => ({
    // action: (
    //   <SvgXml
    //     xml={orders?.service?.category?.icon}
    //     width={22}
    //     height={22}
    //     color={colors.blackColor}
    //   />
    // ),
    service: (
      // `${
      <>
        <SvgXml
          xml={orders?.service?.category?.icon}
          width={22}
          height={22}
          color={colors.blackColor}
        />
        <Text style={{ color: colors.blackColor }}>
          {`\n${orders?.quantity} ${orders?.service?.name}:\n${orders?.url}`}
        </Text>
      </>
    ),
    // }' '${orders?.quantity} ${orders?.service?.name}:\n${orders?.url}`, // orders ID
    cost: orders?.cost_display,
    count: orders?.start_count,
    date: new Date(orders.created_at).toLocaleDateString(), // Format date
    status: orders?.status,
  }));
///
export const mappedDashboardTicketsTableData = (array: any) =>
  array?.map((orders: any) => ({
    subject: `${orders?.subject}`, // orders ID
    ticket: `${orders?.uid}`, // orders ID
    department: `${orders?.department}`, // orders ID
    updated: new Date(orders.updated_at).toLocaleDateString(), // Format date
    status: orders?.status,
  }));
///
export const mappedDashboardFundsTableData = (array: any) =>
  array?.map((orders: any) => ({
    tid: `${orders?.uid}`, // orders ID
    method: `${orders?.method}/n${orders?.method_id}`, // orders ID
    amount: `${orders?.amount_display}`, // orders ID
    date: new Date(orders.created_at).toLocaleDateString(), // Format date
    // invoice: "View",
  }));
///
export const mappedAffiliatesHistoryTableData = (array: any) =>
  array?.map((orders: any) => ({
    date: `${orders?.date}`, // orders ID
    clicks: `${orders?.clicks}`, // orders ID
    registered: `${orders?.registered}`, // orders ID
    commission: `${orders?.commission}`, // orders ID
    status: orders?.status,
  }));

export const dropDownDashboardData = [
  { label: "Orders", value: "orders" },
  { label: "Funds", value: "funds" },
  { label: "Tickets", value: "tickets" },
];

export const headerTitles = [
  "Employee",
  "Interval",
  "Type",
  "Status",
  "Team Head",
  "Actions",
];

export const emailRegx =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const toTitleCase = (str: any) => {
  return str?.replace(
    /\w\S*/g,
    (txt: any) => txt?.charAt(0)?.toUpperCase() + txt.substr(1)?.toLowerCase()
  );
};

export const notificationsData = [
  {
    id: "1",
    userName: "JohnDoe",
    notificationName: "Payment status of order number XYZ",
    timeElapsed: "34 minutes ago",
    userIcon: (
      <FontAwesome name="user-circle" size={38} color={colors.blackColor} />
    ),
  },
  {
    id: "2",
    userName: "JohnDoe",
    notificationName: "Payment status of order number XYZ",
    timeElapsed: "2 hours ago",
    userIcon: (
      <FontAwesome name="user-circle" size={38} color={colors.blackColor} />
    ),
  },
  {
    id: "3",
    userName: "JohnDoe",
    notificationName: "Payment status of order number XYZ",
    timeElapsed: "1 day ago",
    userIcon: (
      <FontAwesome name="user-circle" size={38} color={colors.blackColor} />
    ),
  },
  {
    id: "4",
    userName: "JohnDoe",
    notificationName: "Payment status of order number XYZ",
    timeElapsed: "1 week ago",
    userIcon: (
      <FontAwesome name="user-circle" size={38} color={colors.blackColor} />
    ),
  },
  // Add more notification items as needed
];

//

// const submitFormData = async () => {
//   try {
//     // Create FormData
//     // Create FormData object
//     const formData = new FormData();

//     // Append all key-value pairs to formData
//     formData.append("payment_method_data[type]", "card");
//     formData.append(
//       "payment_method_data[card][number]",
//       "4111 1111 1111 1111"
//     );
//     formData.append("payment_method_data[card][cvc]", "112");
//     formData.append("payment_method_data[card][exp_year]", "25");
//     formData.append("payment_method_data[card][exp_month]", "08");
//     formData.append("payment_method_data[allow_redisplay]", "unspecified");
//     formData.append(
//       "payment_method_data[billing_details][address][country]",
//       "PK"
//     );
//     formData.append(
//       "payment_method_data[payment_user_agent]",
//       "stripe.js/9bc7c050af; stripe-js-v3/9bc7c050af; payment-element"
//     );
//     formData.append("payment_method_data[referrer]", "https://tw.sixerr.com");
//     formData.append("payment_method_data[time_on_page]", "5205028");
//     formData.append(
//       "payment_method_data[client_attribution_metadata][client_session_id]",
//       "80577665-1102-4435-b2c8-1764a08d1a4d"
//     );
//     formData.append(
//       "payment_method_data[client_attribution_metadata][merchant_integration_source]",
//       "elements"
//     );
//     formData.append(
//       "payment_method_data[client_attribution_metadata][merchant_integration_subtype]",
//       "payment-element"
//     );
//     formData.append(
//       "payment_method_data[client_attribution_metadata][merchant_integration_version]",
//       "2021"
//     );
//     formData.append(
//       "payment_method_data[client_attribution_metadata][payment_intent_creation_flow]",
//       "standard"
//     );
//     formData.append(
//       "payment_method_data[client_attribution_metadata][payment_method_selection_flow]",
//       "merchant_specified"
//     );
//     formData.append(
//       "payment_method_data[guid]",
//       "fad1706f-c3e4-491c-a9ab-00f3fafbdca0fa22c1"
//     );
//     formData.append(
//       "payment_method_data[muid]",
//       "40c801f0-14b6-4e19-aea3-fb443ca166954d939a"
//     );
//     formData.append(
//       "payment_method_data[sid]",
//       "371b442b-6015-4431-97fe-b26b362df6ecb6a54a"
//     );
//     formData.append("expected_payment_method_type", "card");
//     formData.append(
//       "radar_options[hcaptcha_token]",
//       "20000000-aaaa-bbbb-cccc-000000000002"
//     );
//     formData.append("use_stripe_sdk", "true");
//     formData.append(
//       "key",
//       "pk_test_51KZJZhH8xfAKtRmZivGaNSmCvGdEsqZf5sQ1rUzuWH90wK4c9ySasujMPwKmp2KcgPj7FxYTXI2EImg0iAIk2Buu00CdS4ZCs5"
//     );
//     formData.append("client_secret", secretKey);
//     // Add more fields as needed

//     // Make API call with FormData
//     const response = await fetch(
//       `https://api.stripe.com/v1/setup_intents/${secretKey}/confirm`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         body: formData,
//       }
//     );

//     console.log("response ===>", response);

//     if (response.ok) {
//       const responseData = await response.json();
//       console.log("FormData response:", responseData);
//       Alert.alert(
//         "Payment Data Submitted",
//         "Your payment details have been successfully submitted."
//       );
//     } else {
//       console.log("Failed to submit form data:", response.statusText);
//       Alert.alert("Error", "Failed to submit payment details.");
//     }
//   } catch (error) {
//     console.error("Error submitting form data:", error);
//   }
// };
//

{
  /* Full Name Input */
}

{
  /* <CardField
            postalCodeEnabled={true}
            placeholders={{
              number: "4242 4242 4242 4242",
            }}
            cardStyle={{
              backgroundColor: "#FFFFFF",
              textColor: "#000000",
            }}
            style={{
              width: "100%",
              height: 50,
              marginVertical: 30,
            }}
            countryCode="PK"
            onCardChange={(details) => {
              console.log(details);
              setCardDetails(details); // Update card details
            }}
          />

          <Button title="Pay" onPress={handlePayment} disabled={loading} /> */
}

{
  /* CardField from Stripe */
}
{
  /* <CardField
            postalCodeEnabled={false}
            placeholders={{
              number: "4242 4242 4242 4242",
            }}
            cardStyle={styles.cardField}
            style={styles.cardContainer}
            onCardChange={(details) => {
              setCardDetails(details);
            }}
          /> */
}
{
  /* Button to confirm payment */
}
{
  /* <Button
          title={loading ? "Processing..." : "Save and Pay"}
          onPress={handlePayment}
          disabled={loading}
        /> */
}

////// billingg confirm api call

// const initializePaymentSheet = async () => {
//   try {
//     setIsLoading(true);
//     const response = await stipeIntentService(authToken, setIsLoading);
//     setIntentData(response?.payload);
//     const { error } = await initPaymentSheet({
//       merchantDisplayName: cardHolderName,
//       customerId: response?.payload?.id,
//       setupIntentClientSecret: response?.payload?.client_secret,
//       allowsDelayedPaymentMethods: true,
//       defaultBillingDetails: {
//         name: cardHolderName,
//       },
//       returnURL: "https://tw.sixerr.com",
//     });
//   } catch (error: any) {
//     console.log(`Error code: ${error.code}`, error.message);
//   } finally {
//     setIsLoading(false);
//   }
// };

// //
// const openPaymentSheet = async () => {
//   if (isLoading) {
//     Alert.alert("Please wait for the payment sheet to initialize");
//     return;
//   }
//   if (!cardHolderName) {
//     showMessage({
//       message: "Please enter the name",
//       type: "info",
//     });
//     return;
//   }

//   const { error, paymentOption } = await presentPaymentSheet();
//   if (error) {
//     console.log(`Error code: ${error.code}`, error.message);
//   } else {
//     Alert.alert("Success", "Your order is confirmed!");
//     console.log(paymentOption);
//     // const createPayment = await createPaymentMethodService(
//     //   paymentMethodId,
//     //   authToken,
//     //   setIsLoading
//     // );
//     // console.log(createPayment);
//     // paymentDataGet();
//   }
// };
