import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:external_app_launcher/external_app_launcher.dart';
import 'package:url_launcher/url_launcher.dart';
import 'dart:io';

class HomePages extends StatelessWidget {
  HomePages({super.key});

  final HomeControllers controller = Get.put(HomeControllers());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Lagona Express', style: TextStyle(fontSize: 18.sp)),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
      ),
      body: SafeArea(
        child: Column(
          children: [
            Container(
              color: Colors.white,
              padding: EdgeInsets.all(8.0),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Obx(() => Text(
                        "Status: ${controller.rideravailability.value}",
                        style: TextStyle(
                          color: Colors.black,
                          fontSize: 18.sp,
                          fontWeight: FontWeight.w500,
                        ),
                      )),
                  Obx(() => Switch(
                        value: controller.isOnline.value,
                        activeColor: AppColors.regcolor,
                        onChanged: (value) {
                          controller.isOnline.value = value;
                          controller.updatestatus();
                        },
                      )),
                ],
              ),
            ),

            // Delivery Status
            Expanded(
              child: Container(
                width: 1.sw,
                color: Colors.white,
                child: Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Obx(() => Text(
                            controller.rideravailability.value == "Available"
                                ? "No pending delivery"
                                : "You're Offline",
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              color: Colors.black,
                              fontSize: 18.sp,
                              fontWeight: FontWeight.w500,
                            ),
                          )),
                      SizedBox(height: 8.h),
                      Obx(() => Text(
                            controller.rideravailability.value == "Available"
                                ? "Please wait to get delivery booking"
                                : "",
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              color: Colors.black,
                              fontSize: 14.sp,
                              fontWeight: FontWeight.w400,
                            ),
                          )),
                      SizedBox(height: 20.h),

                      // Button to open Google Maps with navigation
                      ElevatedButton(
                        onPressed: () {
                          controller.openGoogleMaps();
                        },
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppColors.regcolor,
                          padding: EdgeInsets.symmetric(
                              vertical: 12.h, horizontal: 20.w),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(10.r),
                          ),
                        ),
                        child: Text(
                          "Navigate to Destination",
                          style: TextStyle(fontSize: 16.sp, color: Colors.white),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
