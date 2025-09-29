import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';

import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';

void showorderdetails(BuildContext context) {
  final OrderController controller = Get.find<OrderController>();

  showModalBottomSheet(
    context: context,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(
        top: Radius.circular(20.r),
      ),
    ),
    builder: (BuildContext context) {
      return Obx(() {
        final order = controller.orderDetails;
        if (order.isEmpty) {
          return Center(child: CircularProgressIndicator());
        }

        return Material(
          elevation: 5,
          borderRadius: BorderRadius.vertical(
            top: Radius.circular(20.r),
          ),
          child: Container(
            padding: EdgeInsets.all(16.w),
            height: 500.h,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Order Details',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 22.0,
                  ),
                ),
                SizedBox(height: 15.h),
                Text('Order ID: ${order['mo_order_id']}'),
                Text('Merchant: ${order['mo_merchant_name']}'),
                Text('Status: ${order['mo_order_status']}'),
                SizedBox(height: 10.h),
                Text(
                  'Items:',
                  style: TextStyle(fontWeight: FontWeight.bold),
                ),
                Expanded(
                  child: ListView.builder(
                    itemCount: (order['orderDetails'] as List).length,
                    itemBuilder: (context, index) {
                      var item = order['orderDetails'][index];
                      return ListTile(
                        title: Text(item['od_product_name']),
                        subtitle: Text('Qty: ${item['od_quantity']} - ${item['od_product_price']}'),
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
        );
      });
    },
  );
}
