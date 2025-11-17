import axios from "axios";
import { api, base_url, setUpIntentUrl } from "../constants/apiUrl";
import { showMessage } from "react-native-flash-message";
import { appRoutes } from "../constants/routes";

///dashboard
export const dashboardService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.dashboardUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///announcement
export const announcementService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.announcementUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///profile
export const profileService = async (
  token: any,
  setIsLoading: (loading: boolean) => void,
  navigation: any
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.profileUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log("===>", error.response.status);
    if (error.response.status === 401) {
      navigation.replace(appRoutes.login);
    }
  } finally {
    setIsLoading(false);
  }
};
///editProfile
export const editProfileService = async (
  payload: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("password", payload.password);
  formData.append("password_confirmation", payload.password_confirmation);
  formData.append("_method", "put");

  try {
    setIsLoading(true);

    const response = await axios.post(
      `${api.updateProfileUrl}${payload?.id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Error updating profile:",
      error.response?.data || error.message
    );
    throw error;
  } finally {
    setIsLoading(false);
  }
};

///notificationSetting
export const notificationSettingService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.settingNotificationUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///notificationSettingUpdate
export const notificationSettingUpdateService = async (
  payload: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.post(api.settingNotificationUrl, payload, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response?.status);
  } finally {
    setIsLoading(false);
  }
};

///orderStats
export const orderStatsService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.orderStatsUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///orders
export const ordersService = async (
  token: any,
  setIsLoading: (loading: boolean) => void,
  selectedValue?: any
) => {
  const ordersUrl =
    selectedValue === "0"
      ? `${api.ordersUrl}`
      : `${api.ordersUrl}&status=${selectedValue}`;
  try {
    setIsLoading(true);

    const response = await axios.get(ordersUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};

///funds
export const fundsService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.fundsUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///tickets
export const ticketsService = async (
  token: any,
  setIsLoading: (loading: boolean) => void,
  selectedValue?: any,
  ticketType?: any
) => {
  const ticketUrl =
    selectedValue === "0"
      ? `${base_url}users/ticket-type/${ticketType}/tickets?draw=0&search=`
      : `${base_url}users/ticket-type/${ticketType}/tickets?draw=0&search=&status=${selectedValue}`;

  try {
    setIsLoading(true);

    const response = await axios.get(ticketUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///affiliatesHistory
export const affiliatesHistoryService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  const ticketUrl = `${api.affiliatesHistoryUrl}`;

  try {
    setIsLoading(true);

    const response = await axios.get(ticketUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///affiliatesStats
export const affiliatesStatsService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  const affiliatesUrl = `${api.affiliatesStatsUrl}`;
  try {
    setIsLoading(true);

    const response = await axios.get(affiliatesUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};

///subscriptionStats
export const subscriptionStatsService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.subscriptionStatsUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///subscriptionPlans
export const subscriptionPlansService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.subscriptionPlansUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///createTicket
export const createTicketService = async (
  payload: FormData,
  type: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.post(
      `${api.createTicketUrl}${type}/tickets`,
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};

///createOrder
export const createOrderService = async (
  payload: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.post(`${api.newOrderUrl}`, payload, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    if (error.response.status === 403) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    }
  } finally {
    setIsLoading(false);
  }
};
///chatTicket
export const chatTicketService = async (
  userId: any,
  ticketId: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);
    const response = await axios.get(
      `${api.chatTicketUrl}${userId}/tickets/${ticketId}`,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
    if (error.response.status === 403) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    }
  } finally {
    setIsLoading(false);
  }
};
///replyTicket
export const replyTicketService = async (
  newChat: FormData,
  ticketId: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);
    const response = await axios.post(
      `${api.replyTicketUrl}${ticketId}/reply`,
      newChat,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
    if (error.response.status === 403) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    }
  } finally {
    setIsLoading(false);
  }
};
///applyCoupon
export const applyCouponService = async (
  code: any,
  token: any,
  setCouponCodeError: (error: any) => void,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);
    const response = await axios.post(
      `${api.applyCouponUrl}${code}`,

      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
    if (error.response.status === 403) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    } else if (error.response.status === 404) {
      setCouponCodeError(error?.response?.data?.metadata?.message);
    } else if (error.response.data) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    }
  } finally {
    setIsLoading(false);
  }
};
///categories
export const categoriesService = async (payload: any) => {
  try {
    payload.setIsLoading(true);
    const response = await axios.get(
      `${api.catagoriesUrl}`,

      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${payload?.authToken}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.log(error.response.data);
    console.log(error.response.status);
    if (error.response.status === 403) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    }
  } finally {
    payload?.setIsLoading(false);
  }
};
///services
export const servicesService = async (payload: any) => {
  try {
    payload.setIsLoading(true);
    const response = await axios.get(
      `${api.servicesUrl}`,

      {
        headers: {
          "Content-Type": "multipart/form-data",
          Accept: "application/json",
          Authorization: `Bearer ${payload?.authToken}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.log(error.response.data);
    console.log(error.response.status);
    if (error.response.status === 403) {
      showMessage({
        message: error?.response?.data?.metadata?.message,
        type: "warning",
      });
    }
  } finally {
    payload?.setIsLoading(false);
  }
};

///getPaymentMethod
export const getPaymentMethodService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.paymentMethodGetUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///stipeIntent
export const stipeIntentService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.get(api.stipeIntentUrl, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///stipeIntent
export const confirmPaymentOnBackend = async (
  token: any,
  id: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.post(
      `https://api.stripe.com/v1/setup_intents/${id}/confirm`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};

///createPayment
export const createPaymentService = async (
  token: any,
  payload: any,
  setIsLoading: (loading: boolean) => void
) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("password", payload.password);
  formData.append("password_confirmation", payload.password_confirmation);
  formData.append("_method", "put");
  try {
    setIsLoading(true);

    const response = await axios.get(api.createPaymentMethodUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};

//delete payment method
export const deletePaymentMethodService = async (
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.delete(api.deletePaymentMethodUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
//crreateee payment method
export const createPaymentMethodService = async (
  secretId: string,
  token: string,
  setIsLoading: (loading: boolean) => void
): Promise<any> => {
  try {
    // Start loading
    setIsLoading(true);

    // Log the payload to debug
    console.log("Payload:", { payment_method: secretId });

    // Make the API call
    const response = await axios.post(
      "https://dev.sixerr.com/api/users/stripe/payment_method",
      { payment_method: secretId },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Log and return the successful response
    console.log("Response:", response.data);
    return response.data;
  } catch (error: any) {
    console.log(error.response.data.message);
    return;
    // Log detailed error information
    if (error.response) {
      console.error(
        `Error ${error.response.status}:`,
        error.response.data || "No additional error details"
      );
    } else {
      console.error("Network or other error:", error.message);
    }

    // You can throw or return a custom error message
    throw new Error(
      error.response?.data?.message || "Failed to create payment method"
    );
  } finally {
    // End loading
    setIsLoading(false);
  }
};
///setupIntentService
export const setupIntentServiceService = async (
  token: any,
  payload: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);

    const response = await axios.post(setUpIntentUrl, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
///purchase
export const purchaseService = async (
  payload: any,
  token: any,
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true);
    const response = await axios.post(api.purchaseUrl, payload, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
  } finally {
    setIsLoading(false);
  }
};
