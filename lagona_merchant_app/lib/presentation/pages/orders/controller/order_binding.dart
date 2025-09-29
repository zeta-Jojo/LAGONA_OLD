import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/login/controller/login_controller.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/controller/order_controller.dart';

class OrderBinding extends Bindings {
  @override
  void dependencies() async {
    Get.lazyPut(() => OrderController());
  }
}
