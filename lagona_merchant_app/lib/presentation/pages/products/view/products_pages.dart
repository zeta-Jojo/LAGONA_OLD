import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'dart:convert';
import 'dart:typed_data';

class ProductsPages extends StatelessWidget with Helper{
  const ProductsPages({super.key});

  final List<Map<String, dynamic>> menuItems = const [
    {"title": "Item", "icon": Icons.shopping_bag, "route": "/item"},
    {"title": "Category", "icon": Icons.category, "route": "/category"},
    {"title": "Size", "icon": Icons.format_size, "route": "/size"},
    {"title": "Combo", "icon": Icons.fastfood, "route": "/combo"},
    {"title": "Solo", "icon": Icons.person, "route": "/solo"},
    {"title": "Extra's", "icon": Icons.add_circle, "route": "/extras"},
  ];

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
        padding: EdgeInsets.all(16.w),
        child: GridView.builder(
          itemCount: menuItems.length,
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 3, // 3 items per row
            crossAxisSpacing: 12.w,
            mainAxisSpacing: 12.h,
            childAspectRatio: 1, // Square shape
          ),
          itemBuilder: (context, index) {
            return GestureDetector(
              onTap: () {
                Get.toNamed(menuItems[index]["route"]); // ✅ Fixed navigation
              },
              child: Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12.r),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.grey.withOpacity(0.3),
                      blurRadius: 5,
                      spreadRadius: 2,
                    ),
                  ],
                ),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(
                      menuItems[index]['icon'],
                      size: 40.r,
                      color: AppColors.regcolor,
                    ),
                    SizedBox(height: 8.h),
                    Text(
                      menuItems[index]['title'],
                      style: TextStyle(
                        fontWeight: FontWeight.w600,
                        fontSize: 16.sp,
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}
