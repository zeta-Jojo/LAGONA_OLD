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

void showtopay(BuildContext context) {
  final OrderController controller = Get.find<OrderController>();

  showModalBottomSheet(
    context: context,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(
        top: Radius.circular(20.r),
      ),
    ),
    builder: (BuildContext context) {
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
                'Enter Payment Screenshot',
                style: TextStyle(
                  fontWeight: FontWeight.bold,
                  fontSize: 22.0,
                ),
              ),
              SizedBox(height: 15.h),
              Padding(
                padding: EdgeInsets.symmetric(horizontal: 15.w),
                child: Container(
                  height: 300.h,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(15.r),
                    border: Border.all(
                      color: Colors.grey.withOpacity(0.5),
                      width: 1,
                    ),
                  ),
                  child: Center(
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(15.r),
                      child: GetBuilder<OrderController>(
                        builder: (controller) {
                          return controller.selectedFile.value != null
                              ? Image.file(
                                  controller.selectedFile.value!,
                                  height: 300.h,
                                  width: double.infinity,
                                  fit: BoxFit.cover,
                                )
                              : Image.asset(
                                  'assets/qr-code.png',
                                  height: 300.h,
                                  width: double.infinity,
                                  fit: BoxFit.fill,
                                );
                        },
                      ),
                    ),
                  ),
                ),
              ),
              SizedBox(height: 20.h),
              Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.w),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: GestureDetector(
                        onTap: () {
                          controller.openFileExplorer();
                        },
                        child: Container(
                          height: 60.h,
                          width: 60.w,
                          decoration: BoxDecoration(
                            color: AppColors.regcolor,
                            borderRadius: BorderRadius.circular(15),
                          ),
                          child: Center(
                            child: GetBuilder<OrderController>(
                              builder: (controller) {
                                return Text(
                                  "Select Image",
                                  style: TextStyle(
                                    color: Colors.white,
                                    fontSize: 22.sp,
                                    fontWeight: FontWeight.w500,
                                  ),
                                );
                              },
                            ),
                          ),
                        ),
                      ),
                    ),
                    SizedBox(width: 16.w),
                    Expanded(
                      child: GestureDetector(
                        onTap: () {
                          controller.payorder();
                        },
                        child: Container(
                          height: 60.h,
                          width: 60.w,
                          decoration: BoxDecoration(
                            color: AppColors.regcolor,
                            borderRadius: BorderRadius.circular(15),
                          ),
                          child: Center(
                            child: GetBuilder<OrderController>(
                              builder: (controller) {
                                return Text(
                                  "Pay",
                                  style: TextStyle(
                                    color: Colors.white,
                                    fontSize: 22.sp,
                                    fontWeight: FontWeight.w500,
                                  ),
                                );
                              },
                            ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      );
    },
  );
}
