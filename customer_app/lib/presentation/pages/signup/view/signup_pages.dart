import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/components/Textfield.dart';
import 'package:lagona_customer_app/presentation/pages/signup/controller/signup_controller.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

class SignupPages extends GetView<SignupController> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      resizeToAvoidBottomInset: true,
      body: SafeArea(
        child: SingleChildScrollView(
          keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag,
          child: Padding(
            padding: EdgeInsets.symmetric(horizontal: 24.w),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                SizedBox(height: 5.h),
                Text(
                  "Register",
                  style: TextStyle(fontSize: 28.sp, fontWeight: FontWeight.bold, color: AppColors.regcolor),
                ),
                SizedBox(height: 8.h),
                Text("Please register to login."),
                SizedBox(height: 24.h),
                CustomInputField(
                  controller: controller.firstnameController,
                  hintText: "First Name",
                  icon: Icons.person,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.lastnameController,
                  hintText: "Last Name",
                  icon: Icons.person,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.middlenameController,
                  hintText: "Middle Name",
                  icon: Icons.person,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.valididController,
                  hintText: "Valid ID",
                  icon: Icons.person,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.mobileController,
                  hintText: "Phone Number",
                  icon: Icons.phone,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.emailController,
                  hintText: "Email",
                  icon: Icons.email,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.usernameController,
                  hintText: "Username",
                  icon: Icons.account_circle,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 16.h),
                CustomInputField(
                  controller: controller.passwordController,
                  hintText: "Password",
                  icon: Icons.lock,
                  obscureText: true,
                  borderColor: AppColors.regcolor,
                ),
                SizedBox(height: 24.h),
                ElevatedButton(
                onPressed: () {
                  controller.signup();
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.regcolor,
                  minimumSize: const Size(double.infinity, 50),
                ),
                child: const Text("Sign Up",
                    style: TextStyle(color: Colors.white)),
              ),
              const SizedBox(height: 16),
                GestureDetector(
                  onTap: () {
                    Get.offNamed('/login');
                  },
                  child: RichText(
                    text: TextSpan(
                      text: "Already have an account? ",
                      style: TextStyle(color: Colors.black, fontSize: 14.sp),
                      children: [
                        TextSpan(
                          text: "Sign In",
                          style: TextStyle(color: AppColors.regcolor, fontWeight: FontWeight.bold, fontSize: 14.sp),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
