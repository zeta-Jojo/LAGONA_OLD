import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';
//import 'package:fl_chart/fl_chart.dart';
//import 'package:syncfusion_flutter_charts/charts.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class HomePages extends StatelessWidget {
   HomePages({super.key});

  final HomeControllers controller = Get.put(HomeControllers());


  @override
  Widget build(BuildContext context) {
    return  Scaffold(
      appBar: AppBar(
        title: Text('Merchant Name'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(Icons.notifications_active_outlined),
            onPressed: () {
              Get.offNamed('/cart');
            },
          ),
          Padding(
            padding: EdgeInsets.symmetric(horizontal: 8.w),
            child: CircleAvatar(
              backgroundImage: AssetImage('assets/images/profile.jpg'),
              radius: 16.r,
            ),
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

            // Bar Chart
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