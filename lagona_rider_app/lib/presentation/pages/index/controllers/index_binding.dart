import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/index/controllers/index_controller.dart';

class IndexBinding extends Bindings {
  @override
  void dependencies() async {
    Get.lazyPut(() => IndexControllers());
  }
}