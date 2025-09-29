import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';

void fordelivery(BuildContext context) {
  final OrderController controller = Get.find<OrderController>();
  
  showModalBottomSheet(
    context: context,
    isScrollControlled: true,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(
        top: Radius.circular(20.r),
      ),
    ),
    builder: (BuildContext context) {
      return Obx(() {
        if (controller.orderDetails.isEmpty) {
          return Center(child: CircularProgressIndicator());
        }

        final orderData = controller.orderDetails;
        double riderLat = double.tryParse(orderData['mo_rider_latitude'].toString()) ?? 0.0;
        double riderLng = double.tryParse(orderData['mo_rider_longitude'].toString()) ?? 0.0;
        double customerLat = double.tryParse(orderData['mo_customer_latitude'].toString()) ?? 0.0;
        double customerLng = double.tryParse(orderData['mo_customer_longitude'].toString()) ?? 0.0;
        
        return SafeArea(
          child: Material(
            elevation: 5,
            borderRadius: BorderRadius.vertical(
              top: Radius.circular(20.r),
            ),
            child: Container(
              padding: EdgeInsets.fromLTRB(16.w, 16.h, 16.w, 16.h + MediaQuery.of(context).padding.bottom),
              height: 500.h,
              child: Column(
                children: [
                   Text(
                  'Wait for the rider',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 22.0,
                  ),
                ),
                SizedBox(height: 15.h),
                Expanded(
                  child: FlutterMap(
                    options: MapOptions(
                      initialCenter: LatLng(14.3281087, 121.0131189),
                      initialZoom: 9.0,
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
                            point: LatLng(riderLat, riderLng),
                            width: 50,
                            height: 50,
                            child: Icon(
                              Icons.motorcycle,
                              color: Colors.blue,
                              size: 40,
                            ),
                          ),
                          Marker(
                            point: LatLng(customerLat, customerLng),
                            width: 50,
                            height: 50,
                            child: Icon(
                              Icons.home,
                              color: Colors.red,
                              size: 40,
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    });
  },
  );
}