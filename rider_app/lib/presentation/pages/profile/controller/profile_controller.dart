import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/domain/api_provider/login_api.dart';
import 'package:lagona_merchant_app/domain/api_provider/profile_api.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class ProfileController extends GetxController with Helper {
  var fullName = ''.obs;
  var email = ''.obs;
  var gender = ''.obs;
  var licenseCode = ''.obs;
  var vehicleType = ''.obs;
  var riderSelfie = ''.obs;
  var vehicleImage = ''.obs;
  var driverLicense = ''.obs;
  var orDoc = ''.obs;
  var crDoc = ''.obs;
  var isLoading = true.obs;
  var profileData = {}.obs; // Store profile data

  @override
  void onInit() async {
    super.onInit();
    await profile();
    await fetchProfile();
  }

Future<void> profile() async {
  try {
    final response = await ProfileApi()
        .getprofile();
        
    
  } catch (e) {
    print('ngek: $e');
  }
}

  Future<void> fetchProfile() async {
    try {
      final response = await ProfileApi().getprofile();
      if (response.message == 'success') {
        profileData.value = response.result.isNotEmpty ? response.result[0] : {};
      }
    } catch (e) {
      print('Error fetching profile: $e');
    } finally {
      isLoading.value = false;
    }
  }


}
