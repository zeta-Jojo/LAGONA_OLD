import 'dart:convert';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'dart:io';
import 'package:image_picker/image_picker.dart';
import 'package:path_provider/path_provider.dart';



class SignupController extends GetxController {
  final TextEditingController firstnameController = TextEditingController();
  final TextEditingController lastnameController = TextEditingController();
  final TextEditingController middlenameController = TextEditingController();
  final TextEditingController addressController = TextEditingController();
  final TextEditingController usernameController = TextEditingController();
  final TextEditingController mobileController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();
  final TextEditingController emailController = TextEditingController();
  var selectedFile = Rxn<File>();
  var selectedFileName = RxString('');
  var fileAttachment = RxString('');
  @override
  void onInit() {
    super.onInit();
    print('sadasd');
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
                XFile? image = await picker.pickImage(source: ImageSource.camera);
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
                XFile? image = await picker.pickImage(source: ImageSource.gallery);
                if (image != null) {
                  processSelectedFile(File(image.path), image.name);
                }
                Get.back();
              },
            ),
            ListTile(
              leading: Icon(Icons.file_present, color: Colors.orange),
              title: Text("Files"),
              onTap: () async {
                FilePickerResult? result = await FilePicker.platform.pickFiles();
                if (result != null && result.files.single.path != null) {
                  processSelectedFile(File(result.files.single.path!), result.files.single.name);
                }
                Get.back();
              },
            ),
          ],
        ),
      ),
    );
  }

  void processSelectedFile(File file, String fileName) async {
    selectedFile.value = file;
    selectedFileName.value = fileName;
    
    List<int> fileBytes = await file.readAsBytes();
    fileAttachment.value = base64Encode(fileBytes);
  }

  void removeSelectedFile() {
    selectedFile.value = null;
    selectedFileName.value = '';
    fileAttachment.value = '';
  }

}