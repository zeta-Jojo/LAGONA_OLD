import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/login/controller/login_controller.dart';

class LoginBinding extends Bindings {
  @override
  void dependencies() async {
    Get.lazyPut(() => LoginController());
  }
}
