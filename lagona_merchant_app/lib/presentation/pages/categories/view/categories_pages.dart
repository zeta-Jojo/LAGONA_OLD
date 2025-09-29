import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'dart:convert';
import 'dart:typed_data';

class CategoriesPages extends StatelessWidget with Helper {
  const CategoriesPages({super.key});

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
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              itemCount: 10,
              itemBuilder: (context, index) {
                return Card(
                  margin: EdgeInsets.symmetric(vertical: 8.h, horizontal: 16.w),
                  child: ListTile(
                    title: Text('Categories ${index + 1}'),
                    subtitle: Text('Categories description here'),
                    trailing: Icon(Icons.arrow_forward_ios, size: 16.r),
                    onTap: () {
                      // Handle tap action
                      Get.toNamed('/product/${index + 1}');
                    },
                  ),
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          // Define the action for the button here
          print('Floating button pressed!');
        },
        backgroundColor: AppColors.regcolor,
        child: Icon(Icons.add),
      ),
    );
  }
}
