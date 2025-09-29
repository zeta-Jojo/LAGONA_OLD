import 'package:get/get.dart';
import 'package:lagona_merchant_app/domain/api_provider/home_api.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'package:lagona_merchant_app/domain/repository/location.dart';
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:lagona_merchant_app/presentation/components/showbooking.dart';
import 'package:lagona_merchant_app/presentation/components/showdialog.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/pickup_order.dart';
import 'package:latlong2/latlong.dart';
import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:external_app_launcher/external_app_launcher.dart';
import 'package:url_launcher/url_launcher.dart';
import 'dart:io';

class HomeControllers extends GetxController with Helper {
  var isOnline = false.obs;
  var riderstatus = 'Offline'.obs;
  var order_ride_id = 0.obs;
  var merchant = ''.obs;
  var customername = 'Mark Anasarias'.obs;
  var merchantaddress = ''.obs;
  var customeraddress = ''.obs;
  var merchant_lng = '00.0'.obs;
  var merchant_lat = '00.0'.obs;
  var customer_lng = '00.0'.obs;
  var customer_lat = '00.0'.obs;
  var distance = '0 km'.obs;
  var del_fee = 0.obs;
  var rideravailability = 'Not Available'.obs;
  var _latitude = 14.584249066758561.obs;
  var _longitude = 120.98145093770458.obs;
  var currentLocation = ''.obs;
  var Image = "".obs;
  var orderStatus = ''.obs;
  var isLoading = true.obs;
  var orderDetails = [].obs;
  var merchantName = ''.obs;
  var orderCode = ''.obs;
  var customerName = ''.obs;
  var deliveryFee = 0.obs;
  var activelocation = LatLng(0.1, 0.1).obs;

  @override
  void onInit() async {
    super.onInit();
    await getstatus();
    orderstatus();
    fetchOrderDetails();
    location();

    getCurrentLocation().then((Position position) {
      double latitude = position.latitude;
      double longitude = position.longitude;

      _latitude.value = latitude;
      _longitude.value = longitude;

      print('_latitude: ${_latitude.value}');
      print('_longitude: ${_longitude.value}');

      location();
    });

    Timer.periodic(const Duration(seconds: 10), (timer) {
    
      getCurrentLocation().then((Position position) {
      double latitude = position.latitude;
      double longitude = position.longitude;

      _latitude.value = latitude;
      _longitude.value = longitude;

      print('_latitude: ${_latitude.value}');
      print('_longitude: ${_longitude.value}');
      location();
     

    });
    });
  }

  Future<void> updateRiderStatus() async {
    riderstatus.value = isOnline.value ? 'Online' : 'Offline';
    rideravailability.value = isOnline.value ? 'Available' : 'Not Available';
    //await updatestatus();
  }

  Future<void> updatestatus() async {
    riderstatus.value = isOnline.value ? 'Online' : 'Offline';
    rideravailability.value = isOnline.value ? 'Available' : 'Not Available';
    //updateRiderStatus();
    try {
      final response = await HomeApi().updatestatus(rideravailability.value);
      await getstatus();
    } catch (e) {
      print(e);
    }
  }

  Future<void> getstatus() async {
    try {
      final response = await HomeApi().getstatus();
      if (response.message == 'success' && response.result.isNotEmpty) {
        rideravailability.value = response.result[0]['rider_status'];
        isOnline.value = rideravailability.value == 'Available';
      }
      print('Rider Availability: ${rideravailability.value}');
      print('Is Online: ${isOnline.value}');
    } catch (e) {
      print('Error fetching status: $e');
    }
  }

  Future<void> location() async {
    try {
      final response = await HomeApi().location(_latitude.value, _longitude.value);
      if(response.message == 'success'){
       await getorder();
      }
    } catch (e) {
      print(e);
    }
  }

  Future<void> getorder() async {
    try {
      final response = await HomeApi().getorder();

      if (response.result != null && response.result.isNotEmpty) {
        print('Have Order');

        order_ride_id.value = response.result[0]['order_ride_id'] ?? 0;
        merchant.value = response.result[0]['merchant'];
        merchant_lng.value = response.result[0]['merchant_lng'];
        merchant_lat.value = response.result[0]['merchant_lat'];
        customer_lng.value = response.result[0]['customer_lng'];
        customer_lat.value = response.result[0]['customer_lat'];
        distance.value = response.result[0]['distance'];
        del_fee.value = response.result[0]['del_fee'] ?? 0;

        getGeolocationName(double.parse(merchant_lat.value),
                double.parse(merchant_lng.value))
            .then((locationname) {
          merchantaddress.value = locationname;
          print('address: ${merchantaddress.value}');
        }).catchError((onError) {
          if (kDebugMode) {
            merchantaddress.value = 'Offline Location';
          }
        });

        getGeolocationName(double.parse(customer_lat.value),
                double.parse(customer_lng.value))
            .then((locationname) {
          customeraddress.value = locationname;
          print('address: ${merchantaddress.value}');
        }).catchError((onError) {
          if (kDebugMode) {
            merchantaddress.value = 'Offline Location';
          }
        });

        // Get.to(() => PickupOrder());

        Get.to(() => Showbookingpage());
      } else {
        print('Waiting');
      }
    } catch (e) {
      print('order: $e');
    }
  }

  void orderstatus() async {
    orderStatus.value = await getorderstatus();
    print('orderStatus: $orderStatus');
  }

  void printJsonData() {
    try {
      final file = File('orderinfo.json');
      if (file.existsSync()) {
        String jsonString = file.readAsStringSync();
        var jsonData = jsonDecode(jsonString);
        print(jsonEncode(jsonData)); // Pretty-print JSON
      } else {
        print('Error: orderinfo.json file not found.');
      }
    } catch (e) {
      print('Error reading JSON: $e');
    }
  }

  Future<void> acceptorder() async {
    print('order_ride_id: ${order_ride_id.value}');
    try {
      final response = await HomeApi().acceptorder(order_ride_id.value);
      if (response.message == 'success') {
        final jsonData = json.encode(response.result);

        for (var orderinfo in json.decode(jsonData)) {
          await writeJsonToFile(orderinfo, 'orderinfo.json');
        }

        await writeJsonToFile({'orderstatus': 'accepted'}, 'orderstatus.json');

        // Read and print the contents of orderinfo.json
        final orderInfoData = await readJsonToFile('orderinfo.json');
        print('orderinfo.json contents: $orderInfoData');

        Get.offAllNamed('/index');
      }
    } catch (e) {
      print('order: $e');
    }
  }

Future<void> pickuporder() async {
  isLoading.value = true;
  try {
    final response = await HomeApi().pickuporder(Image.value);
    if (response.message == 'success'){
   await writeJsonToFile({'orderstatus': 'pickup'}, 'orderstatus.json');
    await ShowDialog(
      title: 'Pickup Confirmed',
      text: 'Proceed with delivering the order.',
    );
    Get.offAllNamed('/index');
    }else{  await ShowDialog(
      title: 'Please Wait',
      text: 'Order is not ready to pick up.',
    );}
  } catch (e) {
    print('order: $e');
  } finally {
    isLoading.value = false;
  }
}


  Future<void> dropofforder() async {
    try {
      final response = await HomeApi().dropofforder(Image.value);
      if (response.message == 'success') {
        await writeJsonToFile({'orderstatus': 'waiting'}, 'orderstatus.json');
        await ShowDialog(
          title: 'Drop-off Confirmed',
          text: 'The order has been successfully delivered.',
        );
        Get.offAllNamed('/index');
      }
    } catch (e) {
      print('order: $e');
    }
  }

  Future<void> captureImage() async {
    final ImagePicker picker = ImagePicker();
    final XFile? image = await picker.pickImage(source: ImageSource.camera);

    if (image != null) {
      File imageFile = File(image.path);
      List<int> imageBytes = await imageFile.readAsBytes();
      String base64Image = base64Encode(imageBytes);

      print("Base64 String: $base64Image");

      Image.value = base64Image;

      await pickuporder();
    }
  }

  Future<void> captureImagedropoff() async {
    final ImagePicker picker = ImagePicker();
    final XFile? image = await picker.pickImage(source: ImageSource.camera);

    if (image != null) {
      File imageFile = File(image.path);
      List<int> imageBytes = await imageFile.readAsBytes();
      String base64Image = base64Encode(imageBytes);

      print("Base64 String: $base64Image");

      Image.value = base64Image;

      await dropofforder();
    }
  }

  Future<void> riderorderdetails() async {
    final orderInfoData = await readJsonToFile('orderinfo.json');
    print('orderinfo.json contents: $orderInfoData');
    try {
      final response = await HomeApi().orderdetails();
    } catch (e) {
      print('order: $e');
    }
  }

  Future<void> fetchOrderDetails() async {
    try {
      isLoading(true);
      final response = await HomeApi().orderdetails();

      if (response.status == 200 && response.result.isNotEmpty) {
        var data = response.result[0]; 
        merchantName.value = data['mm_merchant'];
        orderCode.value = data['mm_order_code'];
        customerName.value = data['mm_customer'];
        deliveryFee.value = data['mm_del_fee'];
        distance.value = data['mm_distance'];
        customer_lat.value = data['mm_customer_lat'];
        customer_lng.value = data['mm_customer_lng'];
        orderDetails.assignAll(data['orderDetails']);
      } else {
        Get.snackbar("Error", response.message);
      }
    } catch (e) {
      Get.snackbar("Error", "Failed to load order details");
    } finally {
      isLoading(false);
    }
  }

  Future<void> openGoogleMaps() async {
  double destinationLat = 14.332583797456998;
  double destinationLng = 121.05102096744272;

  Uri googleMapsUrl;

  if (Platform.isAndroid) {
    // Use geo: URI for Android
    googleMapsUrl = Uri.parse("geo:$destinationLat,$destinationLng?q=$destinationLat,$destinationLng");
  } else if (Platform.isIOS) {
    // Use Apple Maps on iOS
    googleMapsUrl = Uri.parse("http://maps.apple.com/?q=$destinationLat,$destinationLng");
  } else {
    // Fallback for other platforms
    googleMapsUrl = Uri.parse("https://www.google.com/maps/search/?api=1&query=$destinationLat,$destinationLng");
  }

if (!await launchUrl(googleMapsUrl, mode: LaunchMode.externalApplication)) {
  // Try opening in a browser if Google Maps is unavailable
  Uri fallbackUrl = Uri.parse("https://www.google.com/maps/search/?api=1&query=$destinationLat,$destinationLng");
  if (!await launchUrl(fallbackUrl, mode: LaunchMode.externalApplication)) {
    throw Exception("Could not launch Google Maps.");
  }
}

}
}
