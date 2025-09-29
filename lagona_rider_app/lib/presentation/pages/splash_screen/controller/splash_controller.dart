import 'dart:async';

import 'package:flutter/scheduler.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class SplashController extends GetxController with Helper {
  @override
  void onInit() {
    super.onInit();
    _loadLoginPage();
  }

  //   Future<void> _loadLoginPage() async {
  //   await Future.delayed(const Duration(seconds: 3));

  //   Map<String, dynamic> loginData = await readJsonToFile('login.json');

  //   if (loginData.isNotEmpty && loginData['islogin'] == true) {
  //     //Get.offNamed('/index');
  //     Get.offNamed('/login');
  //   } else {
  //     Get.offNamed('/login');
  //   }
  // }

  Future<void> _loadLoginPage() async {
  await Future.delayed(const Duration(seconds: 3));

  try {
    Map<String, dynamic> loginData = await readJsonToFile('login.json');
    
    if (loginData.isNotEmpty && loginData['islogin'] == true) {
      Get.offNamed('/index');
      //Get.offNamed('/login');
    } else {
      Get.offNamed('/login');
    }
  } catch (e) {
    Get.offNamed('/login');
  }
}
}