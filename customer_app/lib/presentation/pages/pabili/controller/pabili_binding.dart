import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/pages/pabili/controller/pabili_controller.dart';

class PabiliBinding extends Bindings {
  @override
  void dependencies() async {
    Get.lazyPut(() => PabiliController());
  }
}
