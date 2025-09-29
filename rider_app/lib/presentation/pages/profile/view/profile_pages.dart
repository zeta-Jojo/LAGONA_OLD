import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/profile/controller/profile_controller.dart';

class ProfilePages extends StatelessWidget {
  const ProfilePages({super.key});

  @override
  Widget build(BuildContext context) {
    final ProfileController controller = Get.put(ProfileController());

    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        title: Text('Lagona Express'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
      ),
      body: Obx(() {
        if (controller.isLoading.value) {
          return Center(child: CircularProgressIndicator());
        }

        final profile = controller.profileData;

        return SingleChildScrollView(
          padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 20.h),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              ListTile(
                leading: CircleAvatar(
                  radius: 30.r,
                  backgroundImage: profile['rider_selfie'] != null
                      ? MemoryImage(base64Decode(profile['rider_selfie']))
                      : AssetImage('assets/images/profile.jpg') as ImageProvider,
                ),
                title: Text(
                  profile['full_name'] ?? 'No Name',
                  style: TextStyle(fontSize: 18.sp, fontWeight: FontWeight.bold),
                ),
                subtitle: Text(
                  profile['email'] ?? 'No Email',
                  style: TextStyle(fontSize: 14.sp, color: Colors.grey),
                ),
              ),
              SizedBox(height: 10.h),
              _buildSettingItem(Icons.email_outlined, 'Email', profile['email']),
              _buildSettingItem(Icons.person_outline_outlined, 'Gender', profile['gender']),
              _buildSettingItem(Icons.numbers_outlined, 'License code', profile['license_code']),
              _buildSettingItem(Icons.motorcycle_outlined, 'Vehicle type', profile['vehicle_type']),
              _buildImageItem(Icons.file_copy_outlined, 'Driver license', profile['driver_license']),
              _buildImageItem(Icons.file_copy_outlined, 'Original Certificate', profile['OR']),
              _buildImageItem(Icons.file_copy_outlined, 'Certificate of Registration', profile['CR']),
              _buildImageItem(Icons.file_copy_outlined, 'Vehicle Image', profile['vehicle_image']),
              _buildmerchant(Icons.store_outlined, 'Merchant Priority list', 'Merchant Priority list'),
            ],
          ),
        );
      }),
    );
  }

  Widget _buildSettingItem(IconData icon, String title, String? value) {
    return ListTile(
      leading: Icon(icon, size: 24.sp),
      title: Text(value ?? 'Not provided', style: TextStyle(fontSize: 16.sp)),
    );
  }

  Widget _buildImageItem(IconData icon, String title, String? base64Image) {
    return ListTile(
      leading: Icon(icon, size: 24.sp),
      title: Text(title, style: TextStyle(fontSize: 16.sp)),
      trailing: base64Image != null
          ? GestureDetector(
              onTap: () => _qrcode(base64Image, title),
              child: Icon(Icons.image, color: Colors.blue),
            )
          : Text('Not uploaded', style: TextStyle(color: Colors.grey)),
    );
  }

    Widget _buildmerchant(IconData icon, String title, String? base64Image) {
    return ListTile(
      leading: Icon(icon, size: 24.sp),
      title: Text(title, style: TextStyle(fontSize: 16.sp)),
      trailing: 
         GestureDetector(
              onTap: () {
                  _merchant(title);
              },
              child: Icon(Icons.arrow_forward_ios_outlined, color: Colors.black, size: 20,),
            ),
    );
  }


  void _showImage(String base64Image, String title) {
    Get.dialog(
      AlertDialog(
        title: Text(title),
        content: Image.memory(base64Decode(base64Image)),
        actions: [
          TextButton(onPressed: () => Get.back(), child: Text('Close')),
        ],
      ),
    );
  }

    void _merchant( String title) {
    Get.bottomSheet(
      Container(
        height: 500,
        padding: EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(10)),
        ),
        child: Column(
          children: [
            Text(
              title,
              style: TextStyle(
                color: Colors.black,
                fontSize: 22.sp,
                fontWeight: FontWeight.w500,
              ),
            ),
            SizedBox(height: 15.h),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 15.w),
              child: Container(
                height: 370.h,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(15.r),
                  border: Border.all(
                    color: Colors.grey.withOpacity(0.5),
                    width: 1,
                  ),
                ),
                child: Center(
                  // child: ClipRRect(
                  //   borderRadius: BorderRadius.circular(15.r),
                  //   child: Image.memory(
                  //     base64Decode(base64Image),
                  //     height: 700.h,
                  //     width: 700.w,
                  //     fit: BoxFit.fill,
                  //   ),
                  // ),
                ),
              ),
            ),
            SizedBox(height: 25.h),
            Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.w),
                child: GestureDetector(
                  onTap: () {
                    Get.back();
                   
                  },
                  child: Container(
                    height: 50.h,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: AppColors.regcolor,
                      borderRadius: BorderRadius.circular(15),
                    ),
                    child: Center(
                      child: Text(
                        "Continue",
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 22.sp,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ),
                ))
          ],
        ),
      ),
    );
  }

    void _qrcode(String base64Image, String title) {
    Get.bottomSheet(
      Container(
        height: 500,
        padding: EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(10)),
        ),
        child: Column(
          children: [
            Text(
              title,
              style: TextStyle(
                color: Colors.black,
                fontSize: 22.sp,
                fontWeight: FontWeight.w500,
              ),
            ),
            SizedBox(height: 15.h),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 15.w),
              child: Container(
                height: 370.h,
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
                    child: Image.memory(
                      base64Decode(base64Image),
                      height: 700.h,
                      width: 700.w,
                      fit: BoxFit.fill,
                    ),
                  ),
                ),
              ),
            ),
            SizedBox(height: 25.h),
            Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.w),
                child: GestureDetector(
                  onTap: () {
                    Get.back();
                   
                  },
                  child: Container(
                    height: 50.h,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: AppColors.regcolor,
                      borderRadius: BorderRadius.circular(15),
                    ),
                    child: Center(
                      child: Text(
                        "Close",
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 22.sp,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ),
                ))
          ],
        ),
      ),
    );
  }

}
