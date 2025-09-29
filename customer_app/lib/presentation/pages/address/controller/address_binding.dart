import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/address/controller/address_controller.dart';

class AddressBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => AddressController());
 }
}