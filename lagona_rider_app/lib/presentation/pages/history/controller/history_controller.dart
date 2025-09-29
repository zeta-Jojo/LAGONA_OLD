// main_app_controller.dart
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'dart:convert';
import 'package:intl/intl.dart';
import 'package:lagona_merchant_app/domain/api_provider/history_api.dart';
import 'package:latlong2/latlong.dart';


class HistoryController extends GetxController {
  var selectedDay = DateTime.now().obs;
  var focusedDay = DateTime.now().obs; 
  var isLoading = true.obs;

@override
void onInit() async {
  super.onInit();
await gethistory();
}

Future<void> gethistory() async {
  print(selectedDay.value);
  isLoading.value = true;
  try {
    final response = await HistoryApi().gethistory(selectedDay.value.toString());
    if (response.message == 'success'){
   
    }else{ 

    }
  } catch (e) {
    print('order: $e');
  } finally {
    isLoading.value = false;
  }
}

}
