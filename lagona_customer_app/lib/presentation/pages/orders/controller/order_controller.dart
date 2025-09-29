import 'dart:convert';
import 'dart:io';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:lagona_customer_app/data/model/order_model.dart';
import 'package:lagona_customer_app/domain/api_provider/order_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'dart:convert';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/components/show_dialog.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';

class OrderController extends GetxController with Helper {
  var order_id = ''.obs;
  var Orderlist = <OrderModel>[].obs;
  var orderDetails = {}.obs;
  var isLoading = false.obs;
  File? selectedImageFile;
  String? selectedImageBase64;
  var selectedFile = Rxn<File>();
  var selectedFileName = RxString('');
  var fileAttachment = RxString('');

  @override
  void onInit() {
    getorder();
    super.onInit();
  }

  Future<void> getorder() async {
    try {
      final response = await OrderApi().getorderlist();
      if (response.message == 'success') {
        final jsonData = json.encode(response.result);
        for (var orderlistinfo in json.decode(jsonData)) {
          OrderModel orderlist = OrderModel(
            orderlistinfo['order_id'].toString(),
            orderlistinfo['buisness_name'].toString(),
            orderlistinfo['total'].toString(),
            orderlistinfo['status'].toString(),
          );
          Orderlist.add(orderlist);
        }
      }
    } catch (e) {
      print('Error: $e');
    }
  }

  Future<void> getorderdetails() async {
    print('orderid in controller ${order_id.value}');
    try {
      final response = await OrderApi().getorderdetails(order_id.value);
      orderDetails.value = response.result.isNotEmpty ? response.result[0] : {};
    } catch (e) {
      print('Error: $e');
    }
  }

  Future<void> getqrcode() async {
    print('orderid in controller ${order_id.value}');
    try {
      final response =
          await OrderApi().payorder(order_id.value, selectedImageBase64 ?? '');

      // if (response.message == 'success') {
      //   Get.offNamed('/orderdetails');
      // } else {}
    } catch (e) {
      print('Error: $e');
    }
  }

  Future<void> payorder() async {
    try {
      isLoading.value = true;
      final response =
          await OrderApi().payorder(order_id.value, fileAttachment.value);
      if (response.message == 'success') {
        await ShowDialog(
          title: 'Payment Successful',
          text: 'Please wait for the rider to receive!',
        );
        Get.back();
      }
    } catch (e) {
      print('Error: $e');
      await ShowDialog(
        title: 'Error: $e',
        text: '$e',
      );
    } finally {
      isLoading.value = false;
    }
  }

  Future<void> pickImage(ImageSource source) async {
    final ImagePicker picker = ImagePicker();
    final XFile? image = await picker.pickImage(source: source);

    if (image != null) {
      final File imageFile = File(image.path);
      final List<int> imageBytes = await imageFile.readAsBytes();
      final String base64String = base64Encode(imageBytes);

      selectedImageFile = imageFile;
      selectedImageBase64 = base64String;
      update();
    }
  }

      void prints() {
   print(fileAttachment.value);
  }

    void removeSelectedFile() {
    selectedFile.value = null;
    selectedFileName.value = '';
    fileAttachment.value = '';
  }

  void processSelectedFile(File file, String fileName) async {
    selectedFile.value = file;
    selectedFileName.value = fileName;

    List<int> fileBytes = await file.readAsBytes();
    fileAttachment.value = base64Encode(fileBytes);
  }

    void openFileExplorer() async {
    ImagePicker picker = ImagePicker();
    Get.bottomSheet(
      Container(
        padding: EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(10)),
        ),
        child: Wrap(
          children: [
            ListTile(
              leading: Icon(Icons.camera_alt, color: Colors.blue),
              title: Text("Camera"),
              onTap: () async {
                XFile? image =
                    await picker.pickImage(source: ImageSource.camera);
                if (image != null) {
                  processSelectedFile(File(image.path), image.name);
                }
                Get.back();
              },
            ),
            ListTile(
              leading: Icon(Icons.photo, color: Colors.green),
              title: Text("Gallery"),
              onTap: () async {
                XFile? image =
                    await picker.pickImage(source: ImageSource.gallery);
                if (image != null) {
                  processSelectedFile(File(image.path), image.name);
                }
                Get.back();
              },
            ),
          ],
        ),
      ),
    );
  }

  void showImageSourceDialog(BuildContext context) {
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          title: Text("Choose Image Source"),
          actions: [
            TextButton(
              onPressed: () {
                Navigator.pop(context);
                pickImage(ImageSource.camera);
              },
              child: Text("Camera"),
            ),
            TextButton(
              onPressed: () {
                Navigator.pop(context);
                pickImage(ImageSource.gallery);
              },
              child: Text("Gallery"),
            ),
          ],
        );
      },
    );
  }
}
