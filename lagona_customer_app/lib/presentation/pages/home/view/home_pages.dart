import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'dart:convert';
import 'package:badges/badges.dart' as badges;
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/presentation/pages/home/controller/home_controller.dart';

class HomePages extends GetView<HomeController> with Helper {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Mark Anasarias'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(Icons.shopping_cart_outlined),
            onPressed: () {
              Get.offNamed('/cart');
              //controller.restaurant();
            },
          ),
        ],
      ),
      backgroundColor: AppColors.regcolor,
      body: Column(
        children: [
          Flexible(
            flex: 1,
            child: GestureDetector(
              onTap: () {
                Get.offNamed('/search');
              },
              child: Container(
                color: AppColors.regcolor,
                child: Padding(
                  padding:
                      EdgeInsets.only(right: 10.w, left: 10.w, bottom: 15.h),
                  child: Container(
                    height: 100.h,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(12.r),
                    ),
                    child: Row(
                      children: [
                        SizedBox(width: 20.w),
                        Icon(Icons.search, size: 24.sp, color: Colors.blue),
                        SizedBox(width: 8.w),
                        Text(
                          'Search',
                          style:
                              TextStyle(fontSize: 16.sp, color: Colors.black),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
          Flexible(
            flex: 2,
            child: Container(
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.only(
                  topLeft: Radius.circular(30.r),
                  topRight: Radius.circular(30.r),
                ),
              ),
              child: Padding(
                padding:
                    EdgeInsets.symmetric(horizontal: 11.5.w, vertical: 20.h),
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  children: [
                    categoryItem('assets/pabili.png', 'PaBili', '/pabili'),
                    categoryItem('assets/padala.png', 'Padala'),
                    categoryItem('assets/padala.png', 'Pabili'),
                    categoryItem('assets/angkas.png', 'Angkas'),
                  ],
                ),
              ),
            ),
          ),
          Flexible(
            flex: 8,
            child: SingleChildScrollView(
              child: Container(
                width: ScreenUtil().screenWidth,
                color: Colors.white,
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: 11.5.w),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            'Fast Food',
                            style: TextStyle(
                              color: Colors.black,
                              fontSize: 20.sp,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          IconButton(
                            icon: Icon(
                              Icons.arrow_forward,
                              color: Colors.black,
                            ),
                            onPressed: () {
                              Get.offNamed('/allmerchant',
                                  arguments: 'Fast Food');
                            },
                          ),
                        ],
                      ),
                      SizedBox(height: 10.h),
                      Obx(() => horizontalListView(controller.FastFood)),
                      SizedBox(height: 20.h),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            'Shop',
                            style: TextStyle(
                              color: Colors.black,
                              fontSize: 20.sp,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          IconButton(
                            icon: Icon(
                              Icons.arrow_forward,
                              color: Colors.black,
                            ),
                            onPressed: () {
                              Get.offNamed('/allmerchant',
                                  arguments: 'Convinience Store');
                            },
                          ),
                        ],
                      ),
                      SizedBox(height: 10.h),
                      Obx(() =>
                          horizontalListView(controller.ConvinienceStore)),
                      SizedBox(height: 20.h),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            'Restaurant',
                            style: TextStyle(
                              color: Colors.black,
                              fontSize: 20.sp,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          IconButton(
                            icon: Icon(
                              Icons.arrow_forward,
                              color: Colors.black,
                            ),
                            onPressed: () {
                              Get.offNamed('/allmerchant',
                                  arguments: 'Restaurant');
                            },
                          ),
                        ],
                      ),
                      SizedBox(height: 10.h),
                      Obx(() => horizontalListView(controller.Restaurant)),
                      SizedBox(height: 10.h),
                      Center(child: Text('That\'s all for now!')),
                      SizedBox(height: 10.h),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
      floatingActionButton: Obx(() {
        return controller.deliveryItemCount > 0
            ? badges.Badge(
                position: badges.BadgePosition.topStart(),
                badgeContent: Text(
                  controller.deliveryItemCount.toString(),
                  style: TextStyle(color: Colors.white, fontSize: 16.sp),
                ),
                child: FloatingActionButton(
                  onPressed: () {
                    Get.toNamed('/orderlist');
                  },
                  backgroundColor: AppColors.regcolor,
                  child: Icon(Icons.delivery_dining, color: Colors.white, size: 30,),
                ),
              )
            : SizedBox();
      }),
    );
  }

  Widget categoryItem(String image, String label, [String? route]) {
    return GestureDetector(
      onTap: () {
        if (route != null) {
          Get.toNamed(route);
        }
      },
      child: Container(
        width: 85.w,
        height: 100.h,
        color: Colors.white,
        child: Column(
          children: [
            Container(
              width: 65.w,
              height: 65.h,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: AppColors.regcolor,
              ),
              child: Center(
                child: Image.asset(
                  image,
                  width: 35.w,
                  height: 35.h,
                  color: Colors.white,
                ),
              ),
            ),
            Text(
              label,
              style: TextStyle(
                color: Colors.black,
                fontSize: 16.sp, // Use ScreenUtil for font size
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget horizontalListView(List<dynamic> merchants) {
    return Container(
      width: ScreenUtil().screenWidth,
      height: 200.h,
      color: Colors.white,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        itemCount: merchants.length,
        itemBuilder: (context, index) {
          final merchant = merchants[index];

          var logoBytes = Base64Decoder().convert(merchant.logo);

          return GestureDetector(
            onTap: () {
              print('${merchant.business_name} tapped');
              print('Merchant ID: ${merchant.merchant_id}');
              Get.offNamed('/merchant',
                  arguments: {'merchant_id': merchant.merchant_id});
            },
            child: Container(
              width: 165.w,
              height: 175.h,
              margin: EdgeInsets.only(right: 10.w),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(10.r),
                border: Border.all(color: Colors.black26, width: 0.5.w),
              ),
              child: Column(
                children: [
                  Flexible(
                    flex: 7,
                    child: ClipRRect(
                      borderRadius: BorderRadius.only(
                        topLeft: Radius.circular(10.r),
                        topRight: Radius.circular(10.r),
                      ),
                      child: Image.memory(
                        logoBytes,
                        fit: BoxFit.cover,
                        width: 230.w,
                        height: 175.h,
                      ),
                    ),
                  ),
                  Flexible(
                    flex: 3,
                    child: Padding(
                      padding: EdgeInsets.symmetric(horizontal: 8.w),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            merchant.business_name,
                            style: TextStyle(
                              color: Colors.black,
                              fontSize: 16.sp,
                              fontWeight: FontWeight.w500,
                            ),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                          SizedBox(height: 3.h),
                          Row(
                            children: [
                              Icon(Icons.star,
                                  color: Colors.yellow, size: 18.sp),
                              Text(
                                '4.5',
                                style: TextStyle(
                                    color: Colors.black, fontSize: 14.sp),
                              ),
                            ],
                          ),
                          SizedBox(height: 3.h),
                          Row(
                            children: [
                              Icon(Icons.access_time,
                                  color: Colors.grey, size: 16.sp),
                              SizedBox(width: 4.w),
                              Text(
                                '30 mins - 45 mins',
                                style: TextStyle(
                                    color: Colors.black, fontSize: 14.sp),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
