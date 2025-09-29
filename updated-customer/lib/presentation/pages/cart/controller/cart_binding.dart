import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/cart/controller/cart_controller.dart';
import 'package:lagona_customer_app/presentation/pages/home/controller/home_controller.dart';

class CartBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => CartController());
 }
}