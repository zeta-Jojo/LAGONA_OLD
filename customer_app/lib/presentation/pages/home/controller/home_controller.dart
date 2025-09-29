import 'dart:convert';

import 'package:get/get.dart';
import 'package:lagona_customer_app/data/model/home_model.dart';
import 'package:lagona_customer_app/domain/api_provider/home_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class HomeController extends GetxController with Helper {
  var deliveryItemCount = 0.obs;
  var Restaurant = <RestaurantModel>[].obs;
  var ConvinienceStore = <ConvinienceStoreModel>[].obs;
  var FastFood = <FastFoodModel>[].obs;

  @override
  void onInit() async {
    super.onInit();
    await fastfood();
    await store();
    await restaurant();
    await fetchBadges();
    print(deliveryItemCount.value);
  }

Future<void> fastfood() async {
  try {
    final response = await HomeApi().loadhomemerchant('Fast Food');
    if (response.message == 'success') {
      final jsonData = json.encode(response.result);
      for (var fastfoodinfo in json.decode(jsonData)) {
        String logo = await getlogo(fastfoodinfo['merchant_id'].toString(), 'FastFood');
        FastFoodModel fastfood = FastFoodModel(
          fastfoodinfo['merchant_id'].toString(),
          fastfoodinfo['merchant_code'].toString(),
          fastfoodinfo['business_name'].toString(),
          fastfoodinfo['business_branch'].toString(),
          logo, // Use the retrieved logo
        );
        FastFood.add(fastfood);
      }
    }
  } catch (e) {
    print('Error: $e');
  }
}

Future<void> store() async {
  try {
    final response = await HomeApi().loadhomemerchant('Convinience Store');
    if (response.message == 'success') {
      final jsonData = json.encode(response.result);
      for (var storeinfo in json.decode(jsonData)) {
        String logo = await getlogo(storeinfo['merchant_id'].toString(), 'Store'); // Get the logo value
        ConvinienceStoreModel store = ConvinienceStoreModel(
          storeinfo['merchant_id'].toString(),
          storeinfo['merchant_code'].toString(),
          storeinfo['business_name'].toString(),
          storeinfo['business_branch'].toString(),
          logo, // Use the retrieved logo
        );
        ConvinienceStore.add(store);
      }
    }
  } catch (e) {
    print('Error: $e');
  }
}

Future<void> restaurant() async {
  try {
    final response = await HomeApi().loadhomemerchant('Restaurant');
    if (response.message == 'success') {
      final jsonData = json.encode(response.result);
      for (var restaurantinfo in json.decode(jsonData)) {
        String logo = await getlogo(restaurantinfo['merchant_id'].toString(), 'Restaurant'); // Get the logo value
        RestaurantModel restaurant = RestaurantModel(
          restaurantinfo['merchant_id'].toString(),
          restaurantinfo['merchant_code'].toString(),
          restaurantinfo['business_name'].toString(),
          restaurantinfo['business_branch'].toString(),
          logo,
        );
        Restaurant.add(restaurant);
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
      
      return logo;  
    }
  } catch (e) {
    print('Error: $e');
  }
  return '';
}

Future<void> fetchBadges() async {
  try {
    final response = await HomeApi().getbadges();

    if (response.message == 'success' && response.result.isNotEmpty) {
      var count = response.result[0]['count'] ?? 0;
      deliveryItemCount.value = count;
    }
  } catch (e) {
    print('Error fetching badges: $e');
  }
}
}

