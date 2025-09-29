import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';

class HomeBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => HomeControllers());
 }
}