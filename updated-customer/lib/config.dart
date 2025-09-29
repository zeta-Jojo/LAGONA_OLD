class Config {
  static const String apiUrl = 'http://146.190.82.89:3000/';

  // Local Host Trial
  // static const String apiUrl = 'http://localhost:3000/';

  static const String signup = 'CustomerAppApi/signUp';
  static const String login = 'CustomerAppApi/loginCustomer';
  static const String typemerchant = 'CustomerAppApi/getTypeMerch';
  static const String typemerchantlimit = 'CustomerAppApi/loadMerchantLimit';
  static const String getmerchantlogo = 'CustomerAppApi/loadLogoMerchant';
  static const String getmerchantdetails = 'CustomerAppApi/loadMerchantDetail';
  static const String getsolo = 'CustomerAppApi/getMenuSolo';
  static const String getsoloimage = 'CustomerAppApi/getMenuSoloImage';
  static const String getextra = 'CustomerAppApi/getExtra';
  static const String getextraimage = 'CustomerAppApi/geExtraImage';
  static const String getcombo = 'CustomerAppApi/getCombo';
  static const String getcomboimage = 'CustomerAppApi/geComboImage';
  static const String getallmerchant = 'CustomerAppApi/loadMerchant';
  static const String getitem = 'CustomerAppApi/getItem';
  static const String getitemlogo = 'CustomerAppApi/getItemImage';
  static const String getitemdetails = 'CustomerAppApi/getCompleteItem';
  static const String getaddress = 'CustomerAppApi/viewAddress';
  static const String addaddress = 'CustomerAppApi/addAddress';
  static const String calculatedelfee = 'CustomerAppApi/calculateDeliveryFee';
  static const String checkout = 'CustomerAppApi/customerCheckout';
  static const String badges = 'CustomerAppApi/countUpcomingOrder';
  static const String orderlist = 'CustomerAppApi/loadUpcomingOrder';
  static const String orderdetails = 'CustomerAppApi/detailsUpcomingOrder';
  static const String payorder = 'CustomerAppApi/sendPayment';
}