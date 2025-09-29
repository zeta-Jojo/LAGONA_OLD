import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/domain/api_provider/signup_api.dart';

class SignupController extends GetxController {

  final TextEditingController usernameController = TextEditingController();
  final TextEditingController mobileController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();
  final TextEditingController firstnameController = TextEditingController();
  final TextEditingController lastnameController = TextEditingController();
  final TextEditingController middlenameController = TextEditingController();
  final TextEditingController valididController = TextEditingController();
  final TextEditingController emailController = TextEditingController();
  @override
  void onInit() {
    super.onInit();
    print('sadasd');
  }


    Future<void> signup() async {
    try {
      final response = await SignupApi()
          .signup(firstnameController.text, middlenameController.text, 
          lastnameController.text, valididController.text,
          mobileController.text, emailController.text,
          usernameController.text, passwordController.text);
      if (response.message == 'success') {
        print('success');
        Get.offNamed('/home');
      }
    } catch (e) {
      print(e);
    }
  }
}