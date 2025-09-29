import 'dart:convert';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/data/model/merchant_model.dart';
import 'package:lagona_customer_app/domain/api_provider/merchant_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class MerchantController extends GetxController with Helper {
  var merchant_id = ''.obs;
  var merchant_name = ''.obs;
  var merchant_logo = ''.obs;
  var selectedIndex = 0.obs;
  var Merchant = <MerchantModel>[].obs;
  var Item = <SoloModel>[].obs;
  var ItemDetails = <ItemDetailsModel>[].obs;
  var Solo = <SoloModel>[].obs;
  var Combo = <SoloModel>[].obs;
  var Extra = <SoloModel>[].obs;
  var orderDetails = <Map<String, dynamic>>[].obs;

  @override
  void onInit() {
    super.onInit();
    final arguments = Get.arguments;
    merchant_id.value = arguments['merchant_id'];
    getmerchant();
    getitem();
    getsolo();
    getcombo();
    getextra();
  }


void addToCart(
    String name,
    String merchant_id,
    String productId,
    int quantity,
    dynamic price,
    dynamic image) async {
  int parsedProductId = int.tryParse(productId) ?? 0;
  double parsedPrice = double.tryParse(price.toString()) ?? 0.0;

  // Read existing cart data or initialize an empty cart
  Map<String, dynamic> existingData = await readJsonToFile2('orderlist.json');
  List<dynamic> orderDetails = existingData["order_details"] ?? [];

  // Check if the existing cart contains items from a different merchant
  if (orderDetails.isNotEmpty) {
    String existingMerchantId = orderDetails.first["merchant_id"];
    if (existingMerchantId != merchant_id) {
      // Show confirmation dialog before clearing the cart
      bool confirmClear = await showClearCartDialog();
      if (!confirmClear) return; // If user cancels, do nothing

      // Clear cart data
      orderDetails.clear();
    }
  }

  int existingIndex =
      orderDetails.indexWhere((element) => element["product_id"] == parsedProductId);

  if (existingIndex != -1) {
    orderDetails[existingIndex]["quantity"] += quantity;
    orderDetails[existingIndex]["total_price"] =
        orderDetails[existingIndex]["quantity"] * parsedPrice;
  } else {
    orderDetails.add({
      "category": "Item",
      "name": name,
      "merchant_id": merchant_id,
      "product_id": parsedProductId,
      "quantity": quantity,
      "total_price": quantity * parsedPrice,
      "image": image
    });
  }

  print("Updated Cart: ${jsonEncode(orderDetails)}");

  // Save updated cart data back to the file
  await writeJsonToFile2({"order_details": orderDetails}, 'orderlist.json');
}

Future<bool> showClearCartDialog() async {
  return await Get.dialog(
    AlertDialog(
      title: Text("Clear Cart?"),
      content: Text(
          "You are adding an item from a different merchant. This will clear your existing cart. Do you want to proceed?"),
      actions: [
        TextButton(
          onPressed: () => Get.back(result: false),
          child: Text("Cancel"),
        ),
        TextButton(
          onPressed: () => Get.back(result: true),
          child: Text("Confirm"),
        ),
      ],
    ),
  ) ??
      false; // Default to false if dialog is dismissed
}




void printOrder() async {
  try {
    Map<String, dynamic> orderData = await readJsonToFile('orderlist.json');
    print("Order List JSON: ${jsonEncode(orderData)}");
  } catch (e) {
    print("Error reading orderlist.json: $e");
  }
}



  void placeOrder() {
    double orderTotal = orderDetails.fold(
          0.0,
          (sum, item) => sum + (item["quantity"] * 50.0), 
        ) +
        10.5 + 
        15 + 
        5;

    Map<String, dynamic> orderData = {
      "merchant_id": 1, 
      "customer_id": 1,
      "order_type": "Online Payment",
      "lagona_fee": 10.5,
      "order_total": orderTotal.toDouble(), 
      "address_id": 1, 
      "order_note": "Please deliver between 5-6 PM.",
      "delivery_fee": '',
      "order_fee": 5,
      "order_details": orderDetails
    };

    print("Final Order JSON: ${jsonEncode(orderData)}");

  }

  Future<void> getmerchant() async {
    try {
      final response = await MerchantApi().getmerchant(merchant_id.value);
      if (response.message == 'success') {
        print(response.result);
        final jsonData = json.encode(response.result);
        for (var merchantinfo in json.decode(jsonData)) {
          MerchantModel merchant = MerchantModel(
            merchantinfo['merchant_id'].toString(),
            merchantinfo['merchant_code'].toString(),
            merchantinfo['business_name'].toString(),
            merchantinfo['business_branch'].toString(),
            merchantinfo['logo'].toString(),
          );
          merchant_name.value = merchant.business_name;
          merchant_logo.value = merchant.logo;
        }
      }
    } catch (e) {}
  }

  //ITEM

  Future<void> getitem() async {
    print(merchant_id.value);
    try {
      final response = await MerchantApi().getitem(merchant_id.value);
      print('item: ${response.message}');
      if (response.message == 'success') {
        print('item: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var iteminfo in json.decode(jsonData)) {
          String logo = await getitemlogo(iteminfo['item_id'].toString());
          SoloModel item = SoloModel(
            iteminfo['item_id'].toString(),
            iteminfo['item_name'].toString(),
            iteminfo['description'].toString(),
            iteminfo['item_price'].toString(),
            logo,
          );
          Item.add(item);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getitemlogo(String id) async {
    try {
      final response = await MerchantApi().getitemlogo(id);
      if (response.message == 'success' &&
          response.result is List &&
          response.result.isNotEmpty) {
        var logo = response.result[0]['item_image'];
        if (logo != null && logo is String) {
          print('logoss: $logo');
          return logo;
        }
      }
    } catch (e) {
      print('Errorss: $e');
    }
    return '';
  }

  Future<void> getitemdetails(id) async {
    try {
      final response = await MerchantApi().getitemdetails(id);
      print('item: ${response.message}');
      if (response.message == 'success') {
        print('item: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var iteminfo in json.decode(jsonData)) {
          ItemDetailsModel itemdetails = ItemDetailsModel(
            iteminfo['item_id'].toString(),
            iteminfo['item_name'].toString(),
            iteminfo['item_image'].toString(),
            iteminfo['size'].toString(),
            iteminfo['category_id'].toString(),
            iteminfo['merchant_id'].toString(),
            iteminfo['description'].toString(),
            iteminfo['item_price'].toString(),
            iteminfo['is_available'].toString(),
            iteminfo['created_at'].toString(),
          );
          ItemDetails.add(itemdetails);
          print(itemdetails);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  //SOLO

  Future<void> getsolo() async {
    print('solo');
    try {
      final response = await MerchantApi().getsolo(merchant_id.value);
      print('solo: ${response.message}');
      if (response.message == 'success') {
        print('solo: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var soloinfo in json.decode(jsonData)) {
          String logo = await getsolologo(soloinfo['solo_id'].toString());
          SoloModel solo = SoloModel(
            soloinfo['solo_id'].toString(),
            soloinfo['solo_name'].toString(),
            soloinfo['description'].toString(),
            soloinfo['price'].toString(),
            logo,
          );
          Solo.add(solo);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getsolologo(String id) async {
    try {
      final response = await MerchantApi().getlogo(id);
      if (response.message == 'success' && response.result is List) {
        var logo = response.result[0]['meal_image'];
        print('logo: $logo');
        return logo;
      }
    } catch (e) {
      print('Error: $e');
    }
    return '';
  }

  //COMBO

  Future<void> getcombo() async {
    print('combo');
    try {
      final response = await MerchantApi().getcombo(merchant_id.value);
      print('combo: ${response.message}');
      if (response.message == 'success') {
        print('combo: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var comboinfo in json.decode(jsonData)) {
          String logo = await getcombologo(comboinfo['combo_id'].toString());
          SoloModel combo = SoloModel(
            comboinfo['combo_id'].toString(),
            comboinfo['combo_name'].toString(),
            comboinfo['description'].toString(),
            comboinfo['price'].toString(),
            logo,
          );
          Combo.add(combo);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getcombologo(String id) async {
    try {
      final response = await MerchantApi().getcombologo(id);
      if (response.message == 'success' && response.result is List) {
        var logo = response.result[0]['meal_image'];
        print('logo: $logo');
        return logo;
      }
    } catch (e) {
      print('Error: $e');
    }
    return '';
  }

//Extra

  Future<void> getextra() async {
    try {
      final response = await MerchantApi().getextra(merchant_id.value);
      print('extra: ${response.message}');
      if (response.message == 'success') {
        print('extra: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var extrainfo in json.decode(jsonData)) {
          String logo = await getextralogo(extrainfo['extra_id'].toString());
          SoloModel extra = SoloModel(
            extrainfo['extra_id'].toString(),
            extrainfo['extra_name'].toString(),
            extrainfo['description'].toString(),
            extrainfo['extra_price'].toString(),
            logo,
          );
          Extra.add(extra);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getextralogo(String id) async {
    try {
      final response = await MerchantApi().getextralogo(id);
      if (response.message == 'success' && response.result is List) {
        var logo = response.result[0]['extra_image'];
        print('logo: $logo');
        return logo;
      }
    } catch (e) {
      print('Error: $e');
    }
    return '';
  }
}
