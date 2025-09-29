// main_app_controller.dart
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'dart:convert';
import 'package:intl/intl.dart';
import 'package:lagona_merchant_app/data/model/history_model.dart';
import 'package:lagona_merchant_app/domain/api_provider/history_api.dart';
import 'package:latlong2/latlong.dart';


class HistoryController extends GetxController {
  var selectedDay = DateTime.now().obs;
  var focusedDay = DateTime.now().obs; 
  var isLoading = true.obs;
  var History = <HistoryModel>[].obs;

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
        final jsonData = json.encode(response.result);
        for (var historyinfo in json.decode(jsonData)) {
          HistoryModel history = HistoryModel(
            historyinfo['mm_order_ride_id'].toString(),
            historyinfo['mm_merchant'].toString(),
            historyinfo['mm_order_code'].toString(),
            historyinfo['mm_order_id'].toString(),
            historyinfo['mm_customer'].toString(),
            historyinfo['mm_merchant_lng'].toString(),
            historyinfo['mm_merchant_lat'].toString(),
            historyinfo['mm_customer_lng'].toString(),
            historyinfo['mm_customer_lat'].toString(),
            historyinfo['mm_distance'].toString(),
            historyinfo['mm_del_fee'].toString(),
          );
          History.add(history);
        }
    }else{ 

    }
  } catch (e) {
    print('order: $e');
  } finally {
    isLoading.value = false;
  }
}

}
