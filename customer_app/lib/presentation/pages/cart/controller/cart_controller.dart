import 'dart:convert';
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
import 'package:lagona_customer_app/presentation/components/show_dialog.dart';
import 'package:latlong2/latlong.dart';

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
  void onInit() async {
    super.onInit();
   fetchCustomerId();
   await CartList();
   await getaddress();
   await getCurrentLocation().then((Position position) {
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
  Map<String, dynamic> cart = await readJsonToFile2('orderlist.json');
  if (cart.containsKey('order_details') && cart['order_details'] is List) {
    var orderDetails = cart['order_details'] as List;
    orderDetails.first['merchant_id'];
    print('merchantsssss: ${orderDetails.first['merchant_id']}');
     print('merchantsssss1: ${orderDetails}');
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

    await writeJsonToFile2({"order_details": orderDetails}, 'orderlist.json');
  }

  Future<void> getaddress() async {
    try {
      final response = await Address().getaddress();
      final jsonData = json.encode(response.result);
      for (var addressinfo in json.decode(jsonData)) {
        AddressModel address = AddressModel(
          addressinfo['address_id'].toString(),
          addressinfo['customer_id'].toString(),
          addressinfo['address'].toString(),
          addressinfo['geo_code'].toString(),
          addressinfo['latitude'].toString(),
          addressinfo['longitude'].toString(),
          addressinfo['type'].toString(),
          addressinfo['status'].toString(),
          addressinfo['create_date'].toString(),
        );
        CustomerAddress.add(address);
      }
    } catch (e) {
      print('Error fetching address: $e');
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
    CartList();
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
            .result[0]; // Assuming the first element contains the required data
        distance.value = data['distance'].toString();
        delivery_fee.value = data['delivery_fee'].toString();
        print(
            'Distance: ${distance.value}, Delivery Fee: ${delivery_fee.value}');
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
          "estimated_time": "39 mins",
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
        Get.offNamed('/home');
        await writeJsonToFile2({"order_details": []}, 'orderlist.json');
        CartItem.clear();
        CartItem.refresh();
      }
    } catch (e) {
      print('error: $e');
    }
  }

  
}
