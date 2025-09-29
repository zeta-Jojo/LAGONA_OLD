import 'dart:convert';

import 'package:get/get.dart';
import 'package:lagona_customer_app/data/model/home_model.dart';
import 'package:lagona_customer_app/data/model/pabili_model.dart';
import 'package:lagona_customer_app/domain/api_provider/home_api.dart';
import 'package:lagona_customer_app/domain/api_provider/pabili_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class AllMerchantController extends GetxController with Helper {

  var Restaurant = <RestaurantModel>[].obs;
  var ConvinienceStore = <ConvinienceStoreModel>[].obs;
  var FastFood = <FastFoodModel>[].obs;
  var Merchant = <FastFoodModel>[].obs;
  var type = ''.obs;

@override
void onInit() async {
  super.onInit();
  var category = Get.arguments as String?; 
  type.value = category ?? '';
  print(category);
  await getallmerchant(category);
}

Future<void> getallmerchant(type) async {
  print('fastfood');
  try {
    final response = await HomeApi().loadmerchant(type);
    if (response.message == 'success') {

      final jsonData = json.encode(response.result);
      for (var fastfoodinfo in json.decode(jsonData)) {
        String logo = await getlogo(fastfoodinfo['merchant_id'].toString(), type);
        FastFoodModel fastfood = FastFoodModel(
          fastfoodinfo['merchant_id'].toString(),
          fastfoodinfo['merchant_code'].toString(),
          fastfoodinfo['business_name'].toString(),
          fastfoodinfo['business_branch'].toString(),
          logo,
        );
        Merchant.add(fastfood);
      }
    }
  } catch (e) {
    print('Error: $e');
  }
}

Future<String> getlogo(String id, type) async {
  try {
    final response = await HomeApi().getlogo(id);
    if (response.message == 'success' && response.result is List) {
      var logo = response.result[0]['logo']; 
      print('logo: $logo'); 
      return logo;  
    }
  } catch (e) {
    print('Error: $e');
  }
  return '';
}
}
