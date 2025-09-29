import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/domain/api_provider/login_api.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class LoginController extends GetxController with Helper {
  var islogin = false.obs;
  final TextEditingController usernameController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();

  @override
  void onInit() {
    super.onInit();
  }

  Future<void> login() async {
    try {
      final response = await LoginApi()
          .login(usernameController.text, passwordController.text);
      
      if (response.message == 'success') {
        final jsonData = json.encode(response.result);
        
        for (var userinfo in json.decode(jsonData)) {
          await writeJsonToFile(userinfo, 'metadata.json');
        }

        print('userInfo: $jsonData');

        await writeJsonToFile({'islogin': true}, 'login.json');
        Get.offNamed('/index');
      }
    } catch (e) {
      print(e);
    }
  }

}
