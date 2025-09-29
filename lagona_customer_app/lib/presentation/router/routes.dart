import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/address/controller/address_binding.dart';
import 'package:lagona_customer_app/presentation/pages/address/view/add_address_pages.dart';
import 'package:lagona_customer_app/presentation/pages/all_merchant/controller/all_merchant_binding.dart';
import 'package:lagona_customer_app/presentation/pages/all_merchant/view/all_merchant_pages.dart';
import 'package:lagona_customer_app/presentation/pages/cart/controller/cart_binding.dart';
import 'package:lagona_customer_app/presentation/pages/cart/view/cart_pages.dart';
import 'package:lagona_customer_app/presentation/pages/home/controller/home_binding.dart';
import 'package:lagona_customer_app/presentation/pages/home/view/home_pages.dart';
import 'package:lagona_customer_app/presentation/pages/login/controller/login_binding.dart';
import 'package:lagona_customer_app/presentation/pages/login/view/login_pages.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_binding.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/view/merchant_pages.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_binding.dart';
import 'package:lagona_customer_app/presentation/pages/orders/pages/order_pending.dart';
import 'package:lagona_customer_app/presentation/pages/orders/pages/order_pages.dart';
import 'package:lagona_customer_app/presentation/pages/pabili/controller/pabili_binding.dart';
import 'package:lagona_customer_app/presentation/pages/pabili/view/pabili_pages.dart';
import 'package:lagona_customer_app/presentation/pages/search/view/search_pages.dart';
import 'package:lagona_customer_app/presentation/pages/signup/controller/signup_binding.dart';
import 'package:lagona_customer_app/presentation/pages/signup/view/signup_pages.dart';
import 'package:lagona_customer_app/presentation/pages/splash_screen/view/splash_pages.dart';

class Routes {
  static final routes = [
    GetPage(
      name: '/',
      page: () => const SplashPage(),
    ),
    GetPage(name: '/login', page: () => LoginPages(), binding: LoginBinding()),
    GetPage(
        name: '/signup', page: () => SignupPages(), binding: SignupBinding()),
    GetPage(name: '/homapage', page: () => HomePages(), binding: HomeBinding()),
    GetPage(name: '/home', page: () => HomePages(), binding: HomeBinding()),
    GetPage(
        name: '/merchant',
        page: () => MerchantPages(),
        binding: MerchantBinding()),
    GetPage(name: '/cart', page: () => CartPages(), binding: CartBinding()),
    GetPage(
      name: '/search',
      page: () => SearchPages(),
    ),
    GetPage(
        name: '/pabili', page: () => PabiliPages(), binding: PabiliBinding()),
    GetPage(
        name: '/allmerchant',
        page: () => AllMerchantPages(),
        binding: AllMerchantBinding()),
    GetPage(
        name: '/addaddress',
        page: () => AddAddressPages(),
        binding: AddressBinding()),
    GetPage(
        name: '/orderlist',
        page: () => OrderPages(),
        binding: OrderBinding()),
        //  GetPage(
        // name: '/orderdetails',
        // page: () => OrderDetails(),
        // binding: OrderBinding()),
  ];
}
