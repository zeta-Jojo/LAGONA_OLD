import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class ProfilePages extends StatelessWidget {
  const ProfilePages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
   appBar: AppBar(
        title: Text('Lagona Express'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(Icons.history_outlined),
            onPressed: () {
              Get.offNamed('/cart');
            },
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 20.h),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Profile section
            ListTile(
              leading: CircleAvatar(
                radius: 30.r,
                backgroundImage: AssetImage('assets/images/profile.jpg'),
              ),
              title: Text('Mark Anasarias', style: TextStyle(fontSize: 18.sp, fontWeight: FontWeight.bold)),
              subtitle: Text('Show profile', style: TextStyle(fontSize: 14.sp, color: Colors.grey)),
              // trailing: Icon(Icons.arrow_forward_ios, size: 18.sp),
              // onTap: () {
              //   // Navigate to profile details page
              // },
            ),
            SizedBox(height: 10.h),
            _buildSettingItem(Icons.phone_android_outlined, 'Mobile number'),
            _buildSettingItem(Icons.email_outlined, 'Email'),
            _buildSettingItem(Icons.person_outline_outlined, 'Gender'),
            _buildSettingItem(Icons.numbers_outlined, 'License code'),
            _buildSettingItem(Icons.motorcycle_outlined, 'Vehicle type'),  
            _buildSettingItem(Icons.file_copy_outlined, 'Driver license'),
            _buildSettingItem(Icons.file_copy_outlined, 'Original certificate'),
            _buildSettingItem(Icons.file_copy_outlined, 'Certificate of registration'),
            _buildSettingItem(Icons.file_copy_outlined, 'Vehicle image'),
          ],
        ),
      ),

    );
  }


  Widget _buildSettingItem(IconData icon, String title) {
    return ListTile(
      leading: Icon(icon, size: 24.sp),
      title: Text(title, style: TextStyle(fontSize: 16.sp)),
      trailing: Icon(Icons.arrow_forward_ios, size: 16.sp, color: Colors.grey),
      onTap: () {
      },
    );
  }

}
