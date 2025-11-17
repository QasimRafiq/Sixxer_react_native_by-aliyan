import axios from "axios";
import { api } from "../constants/apiUrl";
import { showMessage } from "react-native-flash-message";
import { appRoutes } from "../constants/routes";

///register
export const registerService = async (payload: any) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  formData.append("password", payload.password);

  try {
    const response = await axios.post(api.registerUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
    if (error.response) {
      const errorData = error.response.data;
      if (error.response.status === 422 && errorData.metadata?.message?.email) {
        showMessage({
          type: "warning",
          message: errorData.metadata.message.email[0],
        });
      }
    }
  }
};
///login
export const loginService = async (payload: any, navigation: any) => {
  const formData = new FormData();
  formData.append("email", payload.email);
  formData.append("password", payload.password);

  try {
    const response = await axios.post(api.loginUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error);
    if (error.response.status === 403) {
      await emailVerifyService(payload);
      navigation.navigate(appRoutes.emailVerify, { email: payload?.email });
      return;
    }
    if (error.response) {
      const errorData = error.response.data;
      if (error.response.status === 422 && errorData.metadata?.message?.email) {
        console.error("Email Error:", errorData.metadata.message.email[0]);
        showMessage({
          type: "warning",
          message: errorData.metadata.message.email[0],
        });
      }
    }
  }
};
///forget

export const forgetPasswordService = async (payload: any) => {
  const formData = new FormData();
  formData.append("email", payload.email);

  try {
    const response = await axios.post(api.forgetPasswordUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });

    return response.data;
  } catch (error: any) {
    console.log(error.response.status);
    if (error.response) {
      const errorData = error.response.data;
      if (error.response.status === 422 && errorData.metadata?.message?.email) {
        console.error("Email Error:", errorData.metadata.message.email[0]);
        showMessage({
          type: "warning",
          message: errorData.metadata.message.email[0],
        });
      }
    }
  }
};
///email verify

export const emailVerifyService = async (payload: any) => {
  const formData = new FormData();
  formData.append("email", payload.email);
  if (payload?.code) {
    formData.append("token", payload.code);
  }

  try {
    const response = await axios.post(api.emailVerifyUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });
    if (response.data.metadata?.message) {
      showMessage({
        message: response.data.metadata?.message,
        type: "success",
      });
    }
    return response.data;
  } catch (error: any) {
    // console.log(error.response.status);

    if (error.response) {
      const errorData = error.response.data;
      console.log(errorData.metadata.message.token[0]);
      if (error.response.status === 422) {
        if (errorData.metadata.message.email[0]) {
          console.error("Email Error:", errorData.metadata.message.email[0]);

          showMessage({
            type: "warning",
            message: errorData.metadata.message.email[0],
          });
        } else {
          showMessage({
            type: "warning",
            message: errorData.metadata.message.token[0],
          });
        }
      }
    }
  }
};
