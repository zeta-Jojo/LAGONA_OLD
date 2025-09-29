import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'dart:convert';
import 'dart:typed_data';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class HomePages extends StatelessWidget with Helper {
  HomePages({super.key});

  final HomeControllers controller = Get.put(HomeControllers());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: FutureBuilder<String>(
          future: getfullname(),
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const Text('Loading Merchant Name...');
            } else if (snapshot.hasError) {
              return const Text('Error');
            } else {
              return Text(snapshot.data ?? 'Merchant Name');
            }
          },
        ),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: const Icon(Icons.notifications_active_outlined),
            onPressed: () {
              Get.offNamed('/cart');
            },
          ),
          FutureBuilder<String>(
            future: getmerchantimage(),
            builder: (context, snapshot) {
              if (snapshot.connectionState == ConnectionState.waiting) {
                return Padding(
                  padding: EdgeInsets.symmetric(horizontal: 8.w),
                  child: CircleAvatar(
                    radius: 16.r,
                    backgroundColor: Colors.grey[300], // Placeholder color
                    child: const Icon(Icons.person, color: Colors.white),
                  ),
                );
              } else if (snapshot.hasError || snapshot.data == null || snapshot.data!.isEmpty) {
                return Padding(
                  padding: EdgeInsets.symmetric(horizontal: 8.w),
                  child: CircleAvatar(
                    radius: 16.r,
                    backgroundImage: const AssetImage('assets/images/profile.jpg'), // Default image
                  ),
                );
              } else {
                Uint8List imageBytes = base64Decode(snapshot.data!);
                return Padding(
                  padding: EdgeInsets.symmetric(horizontal: 8.w),
                  child: CircleAvatar(
                    radius: 16.r,
                    backgroundImage: MemoryImage(imageBytes),
                  ),
                );
              }
            },
          ),
        ],
      ),
      body: Padding(
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 20.h),
        child: Column(
          children: [
            // Date Range Picker
            Container(
              padding: EdgeInsets.symmetric(horizontal: 12.w, vertical: 10.h),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(10.r),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black12,
                    blurRadius: 5,
                    spreadRadius: 1,
                  ),
                ],
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    "18-09-2022  to  25-09-2022",
                    style: TextStyle(fontSize: 14.sp, fontWeight: FontWeight.bold),
                  ),
                  Icon(Icons.calendar_today, color: Colors.red, size: 20.sp),
                ],
              ),
            ),
            SizedBox(height: 20.h),
            // Bar Chart Container (Placeholder)
            Container(
              padding: EdgeInsets.all(12.w),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(10.r),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black12,
                    blurRadius: 5,
                    spreadRadius: 1,
                  ),
                ],
              ),
              child: Column(
                children: [
                  Align(
                    alignment: Alignment.centerRight,
                    child: DropdownButton<String>(
                      value: "Revenue",
                      icon: Icon(Icons.arrow_drop_down, color: Colors.black),
                      items: ["Revenue", "Orders"].map((String value) {
                        return DropdownMenuItem<String>(
                          value: value,
                          child: Text(value, style: TextStyle(fontSize: 14.sp)),
                        );
                      }).toList(),
                      onChanged: (String? value) {},
                    ),
                  ),
                  SizedBox(height: 10.h),
                  // You can add your chart widget here
                ],
              ),
            ),
            SizedBox(height: 20.h),
            // Statistics Cards
            _buildStatCard("Total Order", "assets/order.png", "\100"),
            SizedBox(height: 10.h),
            _buildStatCard("Total Completed", "assets/completed.png", "\100"),
            SizedBox(height: 10.h),
            _buildStatCard("Total Cancelled", "assets/cancelled.png", "\100"),
          ],
        ),
      ),
    );
  }

  Widget _buildStatCard(String title, String iconPath, String amount) {
    return Container(
      padding: EdgeInsets.all(12.w),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(10.r),
        boxShadow: [
          BoxShadow(
            color: Colors.black12,
            blurRadius: 5,
            spreadRadius: 1,
          ),
        ],
      ),
      child: Row(
        children: [
          CircleAvatar(
            radius: 20.r,
            backgroundColor: Colors.orange.withOpacity(0.2),
            child: Icon(Icons.shopping_cart, color: Colors.orange, size: 20.sp),
          ),
          SizedBox(width: 12.w),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: TextStyle(fontSize: 14.sp, fontWeight: FontWeight.bold)),
              Text("Weekly", style: TextStyle(fontSize: 12.sp, color: Colors.black54)),
            ],
          ),
          Spacer(),
          Text(amount, style: TextStyle(fontSize: 16.sp, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }
}
