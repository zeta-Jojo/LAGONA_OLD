import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/pickup_order.dart';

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
        actions: [
          IconButton(
            icon: Icon(Icons.history_sharp, size: 30.sp),
            onPressed: () {
              Get.to(() => PickupOrder());
            },
          ),
        ],
      ),
      body: SafeArea(
        child: Column(
          children: [
            // Rider Availability Status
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
                width: 1.sw, // Full screen width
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
