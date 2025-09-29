import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/all_merchant/controller/all_merchant_controller.dart';

class AllMerchantBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => AllMerchantController());
 }
}