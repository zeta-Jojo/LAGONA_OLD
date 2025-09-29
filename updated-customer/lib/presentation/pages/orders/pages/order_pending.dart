import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/data/model/merchant_model.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_controller.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';

void showorderPending(BuildContext context) {
  final OrderController controller = Get.find<OrderController>();
  int quantity = 1;

  showModalBottomSheet(
    context: context,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(
        top: Radius.circular(20.r),
      ),
    ),
    builder: (BuildContext context) {
      return StatefulBuilder(
        builder: (BuildContext context, StateSetter setState) {
          return Material(
            elevation: 5,
            borderRadius: BorderRadius.vertical(
              top: Radius.circular(20.r),
            ),
            child: Container(
              padding: EdgeInsets.all(16.w),
              height: 500.h,
              child: Column(
                children: [
                      Text(
                    'Please wait for payment',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 22.0,
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      );
    },
  );
}
