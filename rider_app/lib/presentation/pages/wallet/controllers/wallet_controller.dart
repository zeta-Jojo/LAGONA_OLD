import 'dart:convert';
import 'dart:io';
import 'package:intl/intl.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/data/model/loadhub_model.dart';
import 'package:lagona_merchant_app/data/model/topup_model.dart';
import 'package:lagona_merchant_app/data/model/wallet_model.dart';
import 'package:lagona_merchant_app/domain/api_provider/login_api.dart';
import 'package:lagona_merchant_app/domain/api_provider/wallet_api.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'dart:convert';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'dart:io';
import 'package:image_picker/image_picker.dart';
import 'package:lagona_merchant_app/presentation/components/showdialog.dart';
import 'package:path_provider/path_provider.dart';

class WalletController extends GetxController with Helper {
  var rider_id = ''.obs;
  var totalwallet = '0'.obs;
  var topupamount = ''.obs;
  var station_id = ''.obs;
  var LoadHub = <LoadhubModel>[].obs;
  var TopUp = <TopupModel>[].obs;
  var selectedLoadHub = Rxn<int>();
  var selectedFile = Rxn<File>();
  var selectedFileName = RxString('');
  var fileAttachment = RxString('');
  final TextEditingController amountC = TextEditingController();

  @override
  void onInit() async {
    super.onInit();
    wallet();
   await loadingStation();
   await topuphistory();
  }

  Future<void> wallet() async {
    try {
      final response = await WalletApi().getwallet();

      if (response.message == 'success') {
        final jsonData = json.encode(response.result);
        for (var walletinfo in json.decode(jsonData)) {
          WalletModel wallet = WalletModel(
            walletinfo['rider_id'].toString(),
            walletinfo['rider_code'].toString(),
            walletinfo['budget'].toString(),
          );
          totalwallet.value = wallet.budget;
        }
      }
    } catch (e) {
      print(e);
    }
  }

  Future<void> loadingStation() async {
    try {
      final response = await WalletApi().getloadingstation();

      if (response.message == 'success') {
        final jsonData = json.encode(response.result);
        LoadHub.clear();
        for (var loadhubinfo in json.decode(jsonData)) {
          LoadhubModel loadhub = LoadhubModel(
            loadhubinfo['station_id'].toString(),
            loadhubinfo['load_name'].toString(),
            loadhubinfo['load_code'].toString(),
            loadhubinfo['load_address'].toString(),
            loadhubinfo['qr_code'].toString(),
          );
          LoadHub.add(loadhub);
        }
      }
    } catch (e) {
      print('Error fetching load hubs: $e');
    }
  }

  Future<void> increaseQuantity() async {
    int currentAmount = int.tryParse(topupamount.value) ?? 0;
    topupamount.value = (currentAmount + 100).toString();
  }

  Future<void> decreaseQuantity() async {
    int currentAmount = int.tryParse(topupamount.value) ?? 0;
    if (currentAmount >= 100) {
      topupamount.value = (currentAmount - 100).toString();
    } else {
      topupamount.value = '0';
    }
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

  Future<void> topup() async {
    try {
      final response = await WalletApi().submittopup(
          station_id.value, topupamount.value, fileAttachment.value);
      if (response.message == 'success') {
        await ShowDialog(
          title: "Success",
          text: "Please wait for loading hub approval.",
        );
        removeSelectedFile();
        topupamount.value = '';
        Get.back();
      }
    } catch (e) {
      print('Error fetching load hubs: $e');
    }
  }

  
Future<void> topuphistory() async {
  try {
    final response = await WalletApi().topuphistory();
    if (response.message == 'success') {
      final jsonData = json.encode(response.result);
      TopUp.clear();
      for (var topupinfo in json.decode(jsonData)) {
        String formattedDate = '';
        try {
          DateTime parsedDate = DateTime.parse(topupinfo['create_date']);
          formattedDate = DateFormat('MMMM d yyyy').format(parsedDate);
        } catch (e) {
          print('Error parsing date: $e');
          formattedDate = topupinfo['create_date'].toString();
        }

        TopupModel topups = TopupModel(
          topupinfo['amount'].toString(),
          formattedDate,
          topupinfo['reload_code'].toString(),
          topupinfo['station_name'].toString(),
          topupinfo['reload_status'].toString(),
        );
        TopUp.add(topups);
      }
    }
  } catch (e) {
    print('Error fetching load hubs: $e');
  }
}
}
