import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_controller.dart';

class MerchantBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => MerchantController());
 }
}