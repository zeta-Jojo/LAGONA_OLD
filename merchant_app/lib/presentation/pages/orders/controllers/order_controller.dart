import 'package:get/get.dart';

class OrderController extends GetxController {
  var selectedStatus = 'Pending'.obs;

  void setSelectedStatus(String status) {
    selectedStatus.value = status;
  }
}
