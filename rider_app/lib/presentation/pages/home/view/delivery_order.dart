import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:lagona_merchant_app/presentation/components/order_details.dart';
import 'package:latlong2/latlong.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class DeliveryOrder extends StatelessWidget {
  DeliveryOrder({super.key});

  final HomeControllers controller = Get.put(HomeControllers());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Map'),
        centerTitle: true,
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
          actions: [
          IconButton(
            icon: Icon(Icons.info_outline, size: 30),
            onPressed: () {
              //Get.offNamed('/cart');
              orderDetails(context);
            },
          ),
        ],
      ),
      body: Stack(
        children: [
          FlutterMap(
            options: MapOptions(
              initialCenter: LatLng(14.32851573347454, 121.022043223109),
              initialZoom: 14.0,
            ),
            children: [
              TileLayer(
                urlTemplate: 'https://{s}.google.com/maps/vt?x={x}&y={y}&z={z}&s=Ga',
                subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
              ),
              MarkerLayer(
                markers: [
                  Marker(
                    point: LatLng(14.32807136979095, 121.01322502082303),
                    width: 50,
                    height: 50,
                    child: Material(
                      elevation: 5,
                      borderRadius: BorderRadius.circular(10),
                      child: Container(
                        padding: EdgeInsets.all(5),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Icon(
                          Icons.person_outline,
                          color: Colors.black,
                          size: 40,
                        ),
                      ),
                    ),
                  ),
                  Marker(
                    point: LatLng(14.333949017232161, 121.02833896087346),
                    width: 50,
                    height: 50,
                    child: Material(
                      elevation: 5,
                      borderRadius: BorderRadius.circular(10),
                      child: Container(
                        padding: EdgeInsets.all(5),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Icon(
                          Icons.motorcycle_outlined,
                          color: Colors.black,
                          size: 40,
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
          Positioned(
            bottom: 10.h,
            left: 16.w,
            right: 16.w,
            child: SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                 // Get.to(() => DeliveryOrder());
                 controller.captureImagedropoff();
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.regcolor,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(8.r),
                  ),
                  padding: EdgeInsets.symmetric(vertical: 14.h),
                ),
                child: Text(
                  "Complete Order",
                  style: TextStyle(fontSize: 16.sp, color: Colors.white),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
