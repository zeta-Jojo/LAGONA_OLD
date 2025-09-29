class Config {
  static const String apiUrl = 'http://192.168.254.109:3000/';

  static const String signup = 'MerchantAppApi/merchantSignUp';
  static const String login = 'MerchantAppApi/loginMerchant';
  static const String getpending = 'MerchantAppApi/getPendingOrders';
  static const String gettoapproved = 'MerchantAppApi/loadToApproved';
  static const String gettoout = 'MerchantAppApi/loadToOut';
  static const String getcomplete = 'MerchantAppApi/loadComplete';
  static const String vieworderdetails = 'MerchantAppApi/viewOrderDetails';
  static const String findrider = 'MerchantAppApi/findRider';
  static const String assignrider = 'MerchantAppApi/assignRider';
  static const String findassignrider = 'MerchantAppApi/findAssignRider';
  static const String orderreadytopay = 'MerchantAppApi/viewOderReadyToPay';
  static const String sendpaidnotif = 'MerchantAppApi/sendPaidNotif';
  static const String getpayment = 'MerchantAppApi/getPayment';
  static const String approvepayment = 'MerchantAppApi/approvePayment';
  static const String checkcomplete = 'MerchantAppApi/viewCompleteOrder';
  static const String riderout = 'MerchantAppApi/riderOut';
  // static const String topup = 'RiderAppApi/riderTopUp';
  // static const String location = 'RiderAppApi/getLocation';
  // static const String getorder = 'RiderAppApi/getOrder';
  // static const String acceptorder = 'RiderAppApi/acceptOrder';
  // static const String pickuporder = 'RiderAppApi/pickupOrder';
  // static const String dropofforder = 'RiderAppApi/dropOffOrder';
  // static const String orderdetails = 'RiderAppApi/orderDetails';
  // static const String orderhistory = 'RiderAppApi/orderHistory';
  // static const String topuphistory = 'RiderAppApi/viewAllTopUP';
}