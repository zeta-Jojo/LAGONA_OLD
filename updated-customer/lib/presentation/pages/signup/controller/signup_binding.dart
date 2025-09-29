import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/signup/controller/signup_controller.dart';

class SignupBinding extends Bindings {
  @override
 void dependencies() async{
  Get.lazyPut(() => SignupController());
 }
}