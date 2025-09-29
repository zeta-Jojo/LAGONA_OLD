import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/home/controller/home_controller.dart';

class HomeBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => HomeController());
 }
}