import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/login/controller/login_controller.dart';
import 'package:lagona_merchant_app/presentation/pages/wallet/controllers/wallet_controller.dart';

class WalletBinding extends Bindings {
  @override
  void dependencies() async {
    Get.lazyPut(() => WalletController());
  }
}
