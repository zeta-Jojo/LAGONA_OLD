import 'package:get/get.dart';

class ProductsController extends GetxController {
  var selectedStatus = 'Item'.obs;

  void setSelectedStatus(String status) {
    selectedStatus.value = status;
  }
}
