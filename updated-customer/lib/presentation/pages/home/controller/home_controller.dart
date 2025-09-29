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
        // Add merchant immediately with empty logo
        FastFoodModel fastfood = FastFoodModel(
          fastfoodinfo['merchant_id'].toString(),
          fastfoodinfo['merchant_code'].toString(),
          fastfoodinfo['business_name'].toString(),
          fastfoodinfo['business_branch'].toString(),
          '', // Empty logo initially
        );
        FastFood.add(fastfood);
        
        // Load logo asynchronously
        _loadLogoAsync(fastfoodinfo['merchant_id'].toString(), 'FastFood', FastFood.length - 1);
      }
    }
  } catch (e) {
    print('Error: $e');
  }
}

// Helper method to load logo asynchronously
Future<void> _loadLogoAsync(String merchantId, String type, int index) async {
  try {
    String logo = await getlogo(merchantId, type);
    if (type == 'FastFood' && index < FastFood.length) {
      FastFood[index].logo = logo;
      FastFood.refresh(); // Trigger UI update
    } else if (type == 'Store' && index < ConvinienceStore.length) {
      ConvinienceStore[index].logo = logo;
      ConvinienceStore.refresh(); // Trigger UI update
    } else if (type == 'Restaurant' && index < Restaurant.length) {
      Restaurant[index].logo = logo;
      Restaurant.refresh(); // Trigger UI update
    }
  } catch (e) {
    print('Error loading logo: $e');
  }
}

Future<void> store() async {
  try {
    final response = await HomeApi().loadhomemerchant('Convinience Store');
    if (response.message == 'success') {
      final jsonData = json.encode(response.result);
      for (var storeinfo in json.decode(jsonData)) {
        // Add merchant immediately with empty logo
        ConvinienceStoreModel store = ConvinienceStoreModel(
          storeinfo['merchant_id'].toString(),
          storeinfo['merchant_code'].toString(),
          storeinfo['business_name'].toString(),
          storeinfo['business_branch'].toString(),
          '', // Empty logo initially
        );
        ConvinienceStore.add(store);
        
        // Load logo asynchronously
        _loadLogoAsync(storeinfo['merchant_id'].toString(), 'Store', ConvinienceStore.length - 1);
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
        // Add merchant immediately with empty logo
        RestaurantModel restaurant = RestaurantModel(
          restaurantinfo['merchant_id'].toString(),
          restaurantinfo['merchant_code'].toString(),
          restaurantinfo['business_name'].toString(),
          restaurantinfo['business_branch'].toString(),
          '', // Empty logo initially
        );
        Restaurant.add(restaurant);
        
        // Load logo asynchronously
        _loadLogoAsync(restaurantinfo['merchant_id'].toString(), 'Restaurant', Restaurant.length - 1);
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

