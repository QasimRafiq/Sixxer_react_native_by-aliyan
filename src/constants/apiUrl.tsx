export const base_url = `https://dev.sixerr.com/api/`;
export const setUpIntentUrl = `https://api.stripe.com/v1/setup_intents/seti_1QCdsUH8xfAKtRmZFbbDR5GA/confirm`;
export const stipePublishKey =
  "pk_test_51KZJZhH8xfAKtRmZivGaNSmCvGdEsqZf5sQ1rUzuWH90wK4c9ySasujMPwKmp2KcgPj7FxYTXI2EImg0iAIk2Buu00CdS4ZCs5";

// export const base_url = `https://tw.sixerr.com/api/`;
export const api = {
  //auth
  registerUrl: `${base_url}register`,
  loginUrl: `${base_url}login`,
  forgetPasswordUrl: `${base_url}auth/forget`,
  emailVerifyUrl: `${base_url}auth/verify`,
  //home
  profileUrl: `${base_url}users/profile`,
  updateProfileUrl: `${base_url}users/user/`,
  announcementUrl: `${base_url}users/announcement/feature`,
  dashboardUrl: `${base_url}users/dashboard`,
  transactionsStatsUrl: `${base_url}users/transactions/stats`,
  userSettingUrl: `${base_url}users/setting`,
  notificationListUrl: `${base_url}users/notifications`,
  plansUrl: `${base_url}users/plans`,
  servicesUrl: `${base_url}users/services`,
  catagoriesUrl: `${base_url}users/categories`,
  showCategoryUrl: `${base_url}users/categories/1`,
  categoryServicesUrl: `${base_url}users/category/1/services`,
  couponsUrl: `${base_url}users/coupons`,
  showCouponsUrl: `${base_url}users/coupons/1`,
  ordersUrl: `${base_url}users/orders?draw=0&search=`,
  showOrderUrl: `${base_url}users/orders/1`,
  updateOrderUrl: `${base_url}users/orders/1?_method=PUT`,
  deleteOrderUrl: `${base_url}users/orders/1`,

  settingNotificationUrl: `${base_url}users/notifications`,
  orderStatsUrl: `${base_url}users/order/stats`,
  paymentMethodGetUrl: `${base_url}users/stripe/payment_method`,
  createPaymentMethodUrl: `${base_url}/users/stripe/payment_method`,
  fundsUrl: `${base_url}users/transactions/stats`,
  ticketsUrl: `${base_url}users/ticket-type/1/tickets?draw=0&search=`,
  affiliatesStatsUrl: `${base_url}users/affiliate/stats`,
  affiliatesHistoryUrl: `${base_url}users/affiliate?draw=0&search=`,
  subscriptionStatsUrl: `${base_url}users/subscription/stats`,
  subscriptionPlansUrl: `${base_url}users/plans`,
  createTicketUrl: `${base_url}users/ticket-type/`,
  newOrderUrl: `${base_url}users/orders`,
  chatTicketUrl: `${base_url}users/ticket-type/`,
  replyTicketUrl: `${base_url}users/ticket/`,
  applyCouponUrl: `${base_url}users/get-coupon-by-code/`,
  stipeIntentUrl: `${base_url}users/stripe/intent/create`,
  deletePaymentMethodUrl: `${base_url}users/stripe/payment_method`,
  purchaseUrl: `${base_url}users/stripe/purchase`,
  createPaymentMethodStripeUrl: `${base_url}stripe/payment_method`,
};
