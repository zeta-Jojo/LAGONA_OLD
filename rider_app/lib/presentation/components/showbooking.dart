import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/pickup_order.dart';
import 'package:latlong2/latlong.dart';

class Showbookingpage extends StatelessWidget {
  final HomeControllers controller = Get.put(HomeControllers());
  final MapController mapController = MapController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('New Order'),
        backgroundColor: AppColors.regcolor,
        actions: [
          TextButton(
            onPressed: () {},
            child: Text('Decline', style: TextStyle(color: Colors.black)),
          ),
        ],
      ),
      body: Obx(
        () {
          LatLng pickupLocation = LatLng(
            double.parse(controller.merchant_lat.value),
            double.parse(controller.merchant_lng.value),
          );

          LatLng dropoffLocation = LatLng(
            double.parse(controller.customer_lat.value),
            double.parse(controller.customer_lng.value),
          );

          return Column(
            children: [
              Container(
                height: 320.h,
                child: FlutterMap(
                  mapController: mapController,
                  options: MapOptions(
                    initialCenter: pickupLocation,
                    initialZoom: 10,
                  ),
                  children: [
                    TileLayer(
                      urlTemplate:
                          'https://{s}.google.com/maps/vt?x={x}&y={y}&z={z}&s=Ga',
                      subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
                    ),
                    MarkerLayer(
                      markers: [
                           Marker(
          point: dropoffLocation,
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
          point: pickupLocation,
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
                Icons.store_outlined,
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
              ),
              Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    ListTile(
                      leading: Icon(Icons.store, color: Colors.black),
                      title: Text("Pickup",
                          style: TextStyle(fontWeight: FontWeight.bold)),
                      subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(controller.merchant.value),
                          Text(controller.merchantaddress.value),
                        ],
                      ),
                    ),
                    Divider(),
                    ListTile(
                      leading: Icon(Icons.location_on, color: Colors.black),
                      title: Text("Drop-off",
                          style: TextStyle(fontWeight: FontWeight.bold)),
                           subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(controller.customername.value),
                          Text(controller.customeraddress.value),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              Spacer(),
              Container(
                padding: EdgeInsets.all(16),
                decoration: BoxDecoration(
                  border: Border(top: BorderSide(color: Colors.grey.shade300)),
                ),
                child: Column(
                  children: [
                    Text("You will earn",
                        style: TextStyle(color: Colors.grey, fontSize: 14)),
                    Text("₱ ${controller.del_fee.value}",
                        style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                            color: Colors.green)),
                    SizedBox(height: 10),
                    SizedBox(
                      width: double.infinity,
                      child: ElevatedButton(
                        onPressed: () {

                          controller.acceptorder();
                          
                        },
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppColors.regcolor,
                          padding: EdgeInsets.symmetric(vertical: 14),
                        ),
                        child: Text("Accept Order",
                            style:
                                TextStyle(fontSize: 18, color: Colors.white)),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}
