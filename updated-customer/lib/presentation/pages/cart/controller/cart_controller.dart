import 'dart:convert';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/data/model/address_model.dart';
import 'package:lagona_customer_app/data/model/cart_model.dart';
import 'package:lagona_customer_app/domain/api_provider/address_api.dart';
import 'package:lagona_customer_app/domain/api_provider/cart_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/domain/repository/location.dart';
import 'package:lagona_customer_app/domain/repository/shared_storage.dart';
import 'package:lagona_customer_app/presentation/components/show_dialog.dart';
import 'package:latlong2/latlong.dart';
import 'package:path_provider/path_provider.dart';

class CartController extends GetxController with Helper {
  var CartItem = <CartModel>[].obs;
  var CustomerAddress = <AddressModel>[].obs;
  final TextEditingController noteC = TextEditingController();
  var _latitude = 0.0.obs;
  var _longitude = 0.0.obs;
  

  
  var _latitudeFence = 0.0.obs;
  var _longitudeFence = 0.0.obs;
  var currentLocation = ''.obs;
  var merchant_id = ''.obs;
  var distance = ''.obs;
  var estimated_time = ''.obs;
  var delivery_fee = '0'.obs;
  var totalorder = '0'.obs;
  var address_id = ''.obs;
  var customer_id = ''.obs;
  var apk = ''.obs;
  var totalorders = '0'.obs;
  var currentStep = 2.obs;
  var selectedAddress = 0.obs;
  var activelocation = LatLng(14.329718, 121.041161).obs;

  @override
  void onInit() {
    super.onInit();
    fetchCustomerId();
    CartList();
    getaddress();
    getCurrentLocation().then((Position position) {
      double latitude = position.latitude;
      double longitude = position.longitude;

      _latitude.value = latitude;
      _longitude.value = longitude;
      _latitudeFence.value = latitude;
      _longitudeFence.value = longitude;

      getGeolocationName(latitude, longitude).then((locationname) {
        currentLocation.value = locationname;
      }).catchError((onError) {
        if (kDebugMode) {
          currentLocation.value = 'Offline Location';
        }
      });
    });
  }

  void fetchCustomerId() async {
    customer_id.value = await getcustomerid();
    apk.value = await gettoken();
  }

  Future<void> CartList() async {
    Map<String, dynamic> cart = await SharedStorage.safeReadJson('orderlist.json');
    if (cart.containsKey('order_details') && cart['order_details'] is List) {
      var orderDetails = cart['order_details'] as List;

      CartItem.assignAll(
          orderDetails.map((item) => CartModel.fromJson(item)).toList());

      if (orderDetails.isNotEmpty &&
          orderDetails.first.containsKey('merchant_id')) {
        merchant_id.value = orderDetails.first['merchant_id'].toString();
      }
    }
  }

  Future<void> increaseQuantity(int index) async {
    var item = CartItem[index];
    int newQuantity = int.parse(item.quantity) + 1;
    double parsedPrice = double.tryParse(item.total_price) ?? 0.0;
    double newTotalPrice =
        newQuantity * (parsedPrice / int.parse(item.quantity));

    CartItem[index] = CartModel(
      item.category,
      item.name,
      item.merchant_id,
      item.product_id,
      newQuantity.toString(),
      newTotalPrice.toString(),
      item.image,
    );

    CartItem.refresh();
    await updateOrderListJson();
  }

  Future<void> decreaseQuantity(int index) async {
    var item = CartItem[index];
    int currentQuantity = int.parse(item.quantity);

    if (currentQuantity > 1) {
      int newQuantity = currentQuantity - 1;
      double parsedPrice = double.tryParse(item.total_price) ?? 0.0;
      double newTotalPrice = newQuantity * (parsedPrice / currentQuantity);

      CartItem[index] = CartModel(
        item.category,
        item.name,
        item.merchant_id,
        item.product_id,
        newQuantity.toString(),
        newTotalPrice.toString(),
        item.image,
      );
    } else {
      CartItem.removeAt(index); // Remove if quantity reaches 0
    }

    CartItem.refresh();
    await updateOrderListJson();
  }

  /// Update `orderlist.json` after any cart modifications
  Future<void> updateOrderListJson() async {
    List<Map<String, dynamic>> orderDetails = CartItem.map((item) => {
          "category": item.category,
          "name": item.name,
          "merchant_id": item.merchant_id,
          "product_id": item.product_id,
          "quantity": int.parse(item.quantity),
          "total_price": double.tryParse(item.total_price) ?? 0.0,
          "image": item.image,
        }).toList();

    await SharedStorage.safeWriteJson({"order_details": orderDetails}, 'orderlist.json');
  }

  Future<void> getaddress() async {
    try {
      final response = await Address().getaddress();
      
      // Check if response is successful and has valid data
      if (response.message != 'success') {
        print('Address API returned error: ${response.message}');
        return;
      }
      
      if (response.result == null || response.result.isEmpty) {
        print('No address data received from API');
        return;
      }
      
      // Ensure result is a list
      final List<dynamic> addressList = response.result is List 
          ? response.result 
          : [response.result];
      
      for (var addressinfo in addressList) {
        // Ensure addressinfo is a Map
        if (addressinfo == null || addressinfo is! Map<String, dynamic>) {
          print('Invalid address data structure: $addressinfo');
          continue;
        }
        
        // Ultra-safe string conversion with comprehensive null/type checking
        String addressId = _safeStringConvert(addressinfo['address_id']);
        String customerId = _safeStringConvert(addressinfo['customer_id']);
        String address = _safeStringConvert(addressinfo['address']);
        String geoCode = _safeStringConvert(addressinfo['geo_code']);
        String latitude = _safeStringConvert(addressinfo['latitude']);
        String longitude = _safeStringConvert(addressinfo['longitude']);
        String type = _safeStringConvert(addressinfo['type']);
        String status = _safeStringConvert(addressinfo['status']);
        String createDate = _safeStringConvert(addressinfo['create_date']);
        
        AddressModel addressModel = AddressModel(
          addressId,
          customerId,
          address,
          geoCode,
          latitude,
          longitude,
          type,
          status,
          createDate,
        );
        CustomerAddress.add(addressModel);
      }
    } catch (e) {
      print('Error fetching address: $e');
    }
  }
  
  // Ultra-safe string conversion method
  String _safeStringConvert(dynamic value) {
    if (value == null) {
      return '';
    }
    
    try {
      // Handle different data types safely
      if (value is String) {
        return value;
      } else if (value is num) {
        return value.toString();
      } else if (value is bool) {
        return value.toString();
      } else if (value is Map || value is List) {
        // Convert complex objects to JSON string
        return json.encode(value);
      } else {
        // Fallback to toString for any other type
        return value.toString();
      }
    } catch (e) {
      print('Error converting value to string: $value, error: $e');
      return '';
    }
  }

  Future<void> fetchCartLocation(dynamic lat, dynamic long, address_id) async {
    print(activelocation.value);
    try {
      double latitude = double.tryParse(lat.toString()) ?? 0.0;
      double longitude = double.tryParse(long.toString()) ?? 0.0;

      activelocation.value = LatLng(latitude, longitude);

      print(activelocation.value);

      String locationName = await getGeolocationName(latitude, longitude);
      currentLocation.value = locationName;
    } catch (e) {
      currentLocation.value = 'Offline Location';
      if (kDebugMode) {
        print('Error fetching location name: $e');
      }
    }
  }

  Future<void> calculatedelfee(addressid) async {
    print('addressid: $addressid');
    address_id.value = addressid;
    print('merchant_id: ${merchant_id.value}');
    try {
      final response =
          await CartApi().calculatedelfees(merchant_id.value, addressid);
      if (response.status == 200 &&
          response.result != null &&
          response.result is List &&
          response.result.isNotEmpty) {
        var data = response
            .result[0];
        distance.value = data['distance'].toString();
        estimated_time.value = data['estimated_time'].toString();
        delivery_fee.value = data['delivery_fee'].toString();
        print(
            'Distance: ${distance.value}, Delivery Fee: ${delivery_fee.value}, Estimated Time: ${estimated_time.value}');
      } else {
        print('Unexpected response message: ${response.message}');
      }
    } catch (e) {
      print('bossing: $e');
    }
  }

  Future<void> placeOrder() async {
    await CartList();

    double orderTotal = CartItem.fold(
          0.0,
          (sum, item) => sum + (double.tryParse(item.total_price) ?? 0.0),
        ) +
        10.5 +
        15 +
        5;

    Map<String, dynamic> orderData = {
      "APK": '${apk.value}',
      "orderData": [
        {
          "merchant_id": merchant_id.value,
          "customer_id": customer_id.value,
          "order_type": "Online Payment",
          "estimated_time": estimated_time.value,
          "lagona_fee": 0,
          "order_total": totalorders.value,
          //"order_total": (totalorder.value + delivery_fee.value),
          "address_id": address_id.value,
          "order_note": noteC.text,
          "delivery_fee": delivery_fee.value,
          "order_fee": 0,
          "order_details": CartItem.map((item) => {
                "category": item.category,
                "product_id": item.product_id,
                "quantity": item.quantity,
              }).toList(),
        }
      ]
    };

    print("Final Order JSON: ${jsonEncode(orderData)}");
    await checkout(orderData);
  }

  Future<void> checkout(orderData) async {
    try {
      final response = await CartApi().checkout(orderData);
      if (response.status == 200) {
        await ShowDialog(
          title: 'Order Successful',
          text: 'Please check your order and proceed with payment.',
        );
        Get.until((route) => route.settings.name == '/home');
        await SharedStorage.safeWriteJson({"order_details": []}, 'orderlist.json');
        CartItem.clear();
        CartItem.refresh();
      }
    } catch (e) {
      print('error: $e');
    }
  }

  
}
