import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';

class OrderBinding extends Bindings {
  @override
  void dependencies() async {
    Get.lazyPut(() => OrderController());
  }
}
