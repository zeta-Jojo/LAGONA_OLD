import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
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

class AddressController extends GetxController with Helper {
  var CartItem = <CartModel>[].obs;
  var CustomerAddress = <AddressModel>[].obs;
  final TextEditingController noteC = TextEditingController();
  var _latitude = 0.0.obs;
  var _longitude = 0.0.obs;
  var currentLocation = ''.obs;
  var geo_code = ''.obs;
  var merchant_id = ''.obs;
  var addressType = 'Home'.obs;
  var currentStep = 1.obs;
  var selectedAddress = 0.obs;
  var activelocation = LatLng(0.00, 0.00).obs;
  MapController mapController = MapController();

  @override
  void onInit() {
    print('print address');
    super.onInit();
    getCurrentLocation().then((Position position) {
      double latitude = position.latitude;
      double longitude = position.longitude;

      _latitude.value = latitude;
      _longitude.value = longitude;

      activelocation.value = LatLng(latitude, longitude);

      getGeolocationName(latitude, longitude).then((locationname) {
        currentLocation.value = locationname;
      }).catchError((onError) {
        if (kDebugMode) {
          currentLocation.value = 'Offline Location';
        }
      });
    });
  }

  Future<void> addaddress() async {
    try {
      final response = await Address().addaddress(
          currentLocation.value,
          geo_code.value,
          _latitude.value.toString(),
          _longitude.value.toString(),
          addressType.value);

      if (response.message == 'success') {
        await ShowDialog(
          title: 'Success',
          text: 'Address added successfully!',
        );

        Get.offAllNamed('/cart');
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<void> pinaddress(LatLng latLng) async {
    _latitude.value = latLng.latitude;
    _longitude.value = latLng.longitude;
    activelocation.value = latLng;

    try {
      String locationname =
          await getGeolocationName(latLng.latitude, latLng.longitude);
      currentLocation.value = locationname;
    } catch (e) {
      if (kDebugMode) {
        currentLocation.value = 'Offline Location';
      }
    }
  }
}
