// import 'package:flutter/material.dart';
// import 'package:flutter_screenutil/flutter_screenutil.dart';
// import 'package:get/get.dart';
// import 'package:flutter_map/flutter_map.dart';
// import 'package:lagona_merchant_app/presentation/components/order_details.dart';
// import 'package:latlong2/latlong.dart';
// import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
// import 'package:lagona_merchant_app/app/config/app_colors.dart';

// class DeliveryOrder extends StatelessWidget {
//   DeliveryOrder({super.key});

//   final HomeControllers controller = Get.put(HomeControllers());

//   @override
//   Widget build(BuildContext context) {
//     return Scaffold(
//       appBar: AppBar(
//         title: Text('Map'),
//         centerTitle: true,
//         backgroundColor: AppColors.regcolor,
//         elevation: 0,
//         automaticallyImplyLeading: false,
//           actions: [
//           IconButton(
//             icon: Icon(Icons.info_outline, size: 30),
//             onPressed: () {
//               //Get.offNamed('/cart');
//               orderDetails(context);
//             },
//           ),
//         ],
//       ),
//       body: Stack(
//         children: [
//           FlutterMap(
//             options: MapOptions(
//               initialCenter: LatLng(14.32851573347454, 121.022043223109),
//               initialZoom: 14.0,
//             ),
//             children: [
//               TileLayer(
//                 urlTemplate: 'https://{s}.google.com/maps/vt?x={x}&y={y}&z={z}&s=Ga',
//                 subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
//               ),
//               MarkerLayer(
//                 markers: [
//                   Marker(
//                     point: LatLng(14.32807136979095, 121.01322502082303),
//                     width: 50,
//                     height: 50,
//                     child: Material(
//                       elevation: 5,
//                       borderRadius: BorderRadius.circular(10),
//                       child: Container(
//                         padding: EdgeInsets.all(5),
//                         decoration: BoxDecoration(
//                           color: Colors.white,
//                           borderRadius: BorderRadius.circular(10),
//                         ),
//                         child: Icon(
//                           Icons.person_outline,
//                           color: Colors.black,
//                           size: 40,
//                         ),
//                       ),
//                     ),
//                   ),
//                   Marker(
//                     point: LatLng(14.333949017232161, 121.02833896087346),
//                     width: 50,
//                     height: 50,
//                     child: Material(
//                       elevation: 5,
//                       borderRadius: BorderRadius.circular(10),
//                       child: Container(
//                         padding: EdgeInsets.all(5),
//                         decoration: BoxDecoration(
//                           color: Colors.white,
//                           borderRadius: BorderRadius.circular(10),
//                         ),
//                         child: Icon(
//                           Icons.motorcycle_outlined,
//                           color: Colors.black,
//                           size: 40,
//                         ),
//                       ),
//                     ),
//                   ),
//                 ],
//               ),
//             ],
//           ),
//           Positioned(
//             bottom: 10.h,
//             left: 16.w,
//             right: 16.w,
//             child: SizedBox(
//               width: double.infinity,
//               child: ElevatedButton(
//                 onPressed: () {
//                  // Get.to(() => DeliveryOrder());
//                  controller.captureImagedropoff();
//                 },
//                 style: ElevatedButton.styleFrom(
//                   backgroundColor: AppColors.regcolor,
//                   shape: RoundedRectangleBorder(
//                     borderRadius: BorderRadius.circular(8.r),
//                   ),
//                   padding: EdgeInsets.symmetric(vertical: 14.h),
//                 ),
//                 child: Text(
//                   "Complete Order",
//                   style: TextStyle(fontSize: 16.sp, color: Colors.white),
//                 ),
//               ),
//             ),
//           ),
//         ],
//       ),
//     );
//   }
// }



import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:http/http.dart' as http;
import 'package:url_launcher/url_launcher.dart'; // Import for launching Google Maps
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/domain/api_provider/home_api.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/components/order_details.dart';

class DeliveryOrder extends StatefulWidget {
  const DeliveryOrder({super.key});

  @override
  State<DeliveryOrder> createState() => _DeliveryOrderState();
}

class _DeliveryOrderState extends State<DeliveryOrder> {
  final HomeControllers controller = Get.put(HomeControllers());

  GoogleMapController? mapController;
  bool isLoading = true;

  LatLng? pickupLocation;
  LatLng? dropoffLocation;

  Set<Polyline> polylines = {};
  List<LatLng> routePoints = [];

  @override
  void initState() {
    super.initState();
    fetchOrderDetails();
  }

  @override
  void dispose() {
    mapController?.dispose();
    super.dispose();
  }

  Future<void> fetchOrderDetails() async {
    try {
      final orderData = await HomeApi().orderdetails();

      debugPrint("API Response: ${orderData.toString()}");

      if (orderData.status == 200 && orderData.result.isNotEmpty) {
        var data = orderData.result[0];

        debugPrint("Merchant Latitude: ${data['mm_merchant_lat']}");
        debugPrint("Merchant Longitude: ${data['mm_merchant_lng']}");
        debugPrint("Customer Latitude: ${data['mm_customer_lat']}");
        debugPrint("Customer Longitude: ${data['mm_customer_lng']}");

        setState(() {
          pickupLocation = LatLng(
            double.tryParse(data['mm_merchant_lat'].toString()) ?? 0.0,
            double.tryParse(data['mm_merchant_lng'].toString()) ?? 0.0,
          );
          dropoffLocation = LatLng(
            double.tryParse(data['mm_customer_lat'].toString()) ?? 0.0,
            double.tryParse(data['mm_customer_lng'].toString()) ?? 0.0,
          );
          isLoading = false; // 🔥 Fix: Stop loading after setting locations
        });

        debugPrint("Pickup Location: $pickupLocation");
        debugPrint("Dropoff Location: $dropoffLocation");

        if (mapController != null && pickupLocation != null) {
          mapController!.animateCamera(
            CameraUpdate.newLatLngZoom(pickupLocation!, 14),
          );
        }

        fetchRoute();
      } else {
        _showError("Failed to fetch order details.");
      }
    } catch (e) {
      _showError("Error fetching order details: $e");
      debugPrint("Error fetching order details: $e");
    }
  }

  // 🔥 Open Google Maps with directions
  void openGoogleMaps() async {
    if (pickupLocation == null || dropoffLocation == null) {
      _showError("Locations are not set yet.");
      return;
    }

    final googleMapsUrl =
        "https://www.google.com/maps/dir/?api=1&origin=${pickupLocation!.latitude},${pickupLocation!.longitude}&destination=${dropoffLocation!.latitude},${dropoffLocation!.longitude}&travelmode=driving";

    if (await canLaunch(googleMapsUrl)) {
      await launch(googleMapsUrl);
    } else {
      _showError("Could not launch Google Maps.");
    }
  }

  Future<void> fetchRoute() async {
    if (pickupLocation == null || dropoffLocation == null) return;

    debugPrint("Fetching route from: $pickupLocation to $dropoffLocation");

    const String apiKey = 'AIzaSyDlHDnlXFQ3-1tFPbPKyDlnyh4cNVGO92o';
    const String url = 'https://routes.googleapis.com/directions/v2:computeRoutes';

    final Map<String, dynamic> requestBody = {
      "origin": {
        "location": {
          "latLng": {
            "latitude": pickupLocation!.latitude,
            "longitude": pickupLocation!.longitude
          }
        }
      },
      "destination": {
        "location": {
          "latLng": {
            "latitude": dropoffLocation!.latitude,
            "longitude": dropoffLocation!.longitude
          }
        }
      },
      "travelMode": "DRIVE",
      "routingPreference": "TRAFFIC_AWARE",
      "computeAlternativeRoutes": false,
      "polylineEncoding": "ENCODED_POLYLINE"
    };

    try {
      final response = await http.post(
        Uri.parse(url),
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "routes.polyline.encodedPolyline"
        },
        body: json.encode(requestBody),
      );

      debugPrint("Route API Response: ${response.body}");

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);

        if (data.containsKey('routes') && data['routes'].isNotEmpty) {
          final encodedPolyline = data['routes'][0]['polyline']['encodedPolyline'];
          List<LatLng> decodedPoints = _decodePolyline(encodedPolyline);

          setState(() {
            routePoints = decodedPoints;
            polylines.clear();
            polylines.add(
              Polyline(
                polylineId: const PolylineId("route"),
                color: Colors.blue,
                width: 5,
                points: routePoints,
              ),
            );
          });

          debugPrint("Route points: $decodedPoints");
        } else {
          _showError("No routes found.");
        }
      } else {
        _showError("Error fetching route: ${response.body}");
      }
    } catch (e) {
      _showError("Network error: $e");
    }
  }

  List<LatLng> _decodePolyline(String encoded) {
    List<LatLng> points = [];
    int index = 0, len = encoded.length;
    int lat = 0, lng = 0;

    while (index < len) {
      int shift = 0, result = 0;
      int byte;
      do {
        byte = encoded.codeUnitAt(index++) - 63;
        result |= (byte & 0x1F) << shift;
        shift += 5;
      } while (byte >= 0x20);
      int dlat = ((result & 1) != 0 ? ~(result >> 1) : (result >> 1));
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        byte = encoded.codeUnitAt(index++) - 63;
        result |= (byte & 0x1F) << shift;
        shift += 5;
      } while (byte >= 0x20);
      int dlng = ((result & 1) != 0 ? ~(result >> 1) : (result >> 1));
      lng += dlng;

      points.add(LatLng(lat / 1E5, lng / 1E5));
    }

    return points;
  }

  void _showError(String message) {
    setState(() {
      isLoading = false;
    });

    Get.snackbar(
      "Error",
      message,
      snackPosition: SnackPosition.BOTTOM,
      backgroundColor: Colors.redAccent,
      colorText: Colors.white,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Google Maps Routing'),
        centerTitle: true,
        backgroundColor: AppColors.regcolor,
      ),
      body: Stack(
        children: [
          GoogleMap(
            initialCameraPosition: CameraPosition(
              target: pickupLocation ?? const LatLng(14.263542, 121.074979),
              zoom: 14.0,
            ),
            onMapCreated: (GoogleMapController controller) {
              mapController = controller;
              if (pickupLocation != null) {
                controller.animateCamera(
                  CameraUpdate.newLatLngZoom(pickupLocation!, 14),
                );
              }
            },
            markers: {
              if (pickupLocation != null) Marker(markerId: MarkerId("pickup"), position: pickupLocation!),
              if (dropoffLocation != null) Marker(markerId: MarkerId("dropoff"), position: dropoffLocation!),
            },
            polylines: polylines,
          ),
          if (isLoading) const Center(child: CircularProgressIndicator()),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: openGoogleMaps,
        backgroundColor: Colors.blue,
        child: const Icon(Icons.directions, color: Colors.white),
      ),
    );
  }
}

