import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/home_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/index/controllers/index_binding.dart';
import 'package:lagona_merchant_app/presentation/pages/index/view/index_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/login/controller/login_binding.dart';
import 'package:lagona_merchant_app/presentation/pages/login/view/login_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/signup/controller/signup_binding.dart';
import 'package:lagona_merchant_app/presentation/pages/splash_screen/view/splash_pages.dart';

import '../pages/signup/view/signup_pages.dart';


class Routes {
  static final routes = [
    GetPage(
      name: '/',
      page: () => const SplashPage(),
    ),
    GetPage(
      name: '/index',
      page: () => Index(),
      binding: IndexBinding()
    ),
    GetPage(
      name: '/home',
      page: () => HomePages(),
    ),
     GetPage(
      name: '/signup',
      page: () => SignupPages(),
      binding: SignupBinding()
    ),
         GetPage(
      name: '/login',
      page: () => LoginPages(),
      binding: LoginBinding()
    ),
    // GetPage(
    //   name: '/cart',
    //   page: () => CartPages(),
    // ),
    // GetPage(
    //   name: '/search',
    //   page: () => SearchPages(),
    // ),
  ];
}
