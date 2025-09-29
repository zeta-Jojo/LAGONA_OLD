import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/home_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/index/controllers/index_binding.dart';
import 'package:lagona_merchant_app/presentation/pages/index/view/index_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/splash_screen/view/splash_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/login/controller/login_binding.dart';
import 'package:lagona_merchant_app/presentation/pages/login/view/login_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/signup/controller/signup_binding.dart';
import 'package:lagona_merchant_app/presentation/pages/signup/view/signup_pages.dart';

// Importing Product Pages
import 'package:lagona_merchant_app/presentation/pages/products/view/item_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/products/view/category_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/products/view/size_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/products/view/combo_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/products/view/solo_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/products/view/extras_pages.dart';

class Routes {
  static final routes = [
    GetPage(
      name: '/',
      page: () => const SplashPage(),
    ),
    GetPage(name: '/login', page: () => LoginPages(), binding: LoginBinding()),
    GetPage(
        name: '/signup', page: () => SignupPages(), binding: SignupBinding()),
    GetPage(
      name: '/index',
      page: () => Index(),
      binding: IndexBinding(),
    ),
    GetPage(
      name: '/home',
      page: () => HomePages(),
    ),

    // Newly Added Product Pages
    GetPage(name: '/item', page: () => const ItemPages()),
    GetPage(name: '/category', page: () => const CategoryPages()),
    GetPage(name: '/size', page: () => const SizePages()),
    GetPage(name: '/combo', page: () => const ComboPages()),
    GetPage(name: '/solo', page: () => const SoloPages()),
    GetPage(name: '/extras', page: () => const ExtrasPages()),

    // Uncomment if needed
    // GetPage(name: '/cart', page: () => CartPages()),
    // GetPage(name: '/search', page: () => SearchPages()),
  ];
}
