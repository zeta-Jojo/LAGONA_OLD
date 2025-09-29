import 'dart:convert';
import 'dart:io';

import 'package:dotted_border/dotted_border.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/components/textfield.dart';
import 'package:lagona_merchant_app/presentation/pages/signup/controller/signup_controller.dart';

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
                  style: TextStyle(
                      fontSize: 28.sp,
                      fontWeight: FontWeight.bold,
                      color: AppColors.regcolor),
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
                  controller: controller.addressController,
                  hintText: "Address",
                  icon: Icons.location_pin,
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
                SizedBox(height: 16.h),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 0.0),
                  child: Obx(
                    () => controller.selectedFileName.isNotEmpty
                        ? Container(
                            width: MediaQuery.of(context).size.width,
                            height: 80,
                            decoration: BoxDecoration(
                              color: Color(0xFFEFF1F6),
                              borderRadius: BorderRadius.circular(5),
                              border: Border.all(
                                color: Colors.grey.withOpacity(0.1),
                                width: 1.0,
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(10.0),
                              child: DottedBorder(
                                color: AppColors.regcolor,
                                dashPattern: [6, 3],
                                strokeWidth: 1.0,
                                borderType: BorderType.RRect,
                                radius: Radius.circular(5),
                                child: Container(
                                  width: MediaQuery.of(context).size.width,
                                  height: 80,
                                  decoration: BoxDecoration(
                                    color: Color(0xFFEFF1F6),
                                  ),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 64,
                                        height: 80,
                                        child: Icon(Icons.file_upload_outlined),
                                      ),
                                      // Expanded(
                                      //   child: Padding(
                                      //     padding: EdgeInsets.only(top: 10),
                                      //     child: Text(
                                      //       controller.selectedFileName.value!,
                                      //       style: TextStyles.Text1,
                                      //       overflow: TextOverflow.ellipsis,
                                      //     ),
                                      //   ),
                                      // ),
                                      Expanded(
                                        child: Text(
                                          controller.selectedFileName.value!,
                                          //style: TextStyles.Text1,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),

                                      Container(
                                        width: 70,
                                        height: 80,
                                        child: GestureDetector(
                                          onTap: controller.removeSelectedFile,
                                          child: Icon(
                                            Icons.close,
                                            color: Colors.red,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          )
                        : GestureDetector(
                            onTap: controller.openFileExplorer,
                            child: Container(
                              width: MediaQuery.of(context).size.width,
                              height: 80,
                              decoration: BoxDecoration(
                                color: Color(0xFFEFF1F6),
                                borderRadius: BorderRadius.circular(5),
                                border: Border.all(
                                  color: Colors.grey.withOpacity(0.1),
                                  width: 1.0,
                                ),
                              ),
                              child: Padding(
                                padding: const EdgeInsets.all(10.0),
                                child: DottedBorder(
                                  color: AppColors.regcolor,
                                  dashPattern: [6, 3],
                                  strokeWidth: 1.0,
                                  borderType: BorderType.RRect,
                                  radius: Radius.circular(5),
                                  child: Row(
                                    children: [
                                      SizedBox(width: 20),
                                      Icon(Icons.file_upload_outlined),
                                      SizedBox(width: 20),
                                      Center(
                                        child: Text(
                                          'Upload Selfie',
                                          //style: TextStyles.Text1,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                  ),
                ),
                   SizedBox(height: 16.h),
                Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 0.0),
                  child: Obx(
                    () => controller.selectedFileName.isNotEmpty
                        ? Container(
                            width: MediaQuery.of(context).size.width,
                            height: 80,
                            decoration: BoxDecoration(
                              color: Color(0xFFEFF1F6),
                              borderRadius: BorderRadius.circular(5),
                              border: Border.all(
                                color: Colors.grey.withOpacity(0.1),
                                width: 1.0,
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(10.0),
                              child: DottedBorder(
                                color: AppColors.regcolor,
                                dashPattern: [6, 3],
                                strokeWidth: 1.0,
                                borderType: BorderType.RRect,
                                radius: Radius.circular(5),
                                child: Container(
                                  width: MediaQuery.of(context).size.width,
                                  height: 80,
                                  decoration: BoxDecoration(
                                    color: Color(0xFFEFF1F6),
                                  ),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 64,
                                        height: 80,
                                        child: Icon(Icons.file_upload_outlined),
                                      ),
                                      // Expanded(
                                      //   child: Padding(
                                      //     padding: EdgeInsets.only(top: 10),
                                      //     child: Text(
                                      //       controller.selectedFileName.value!,
                                      //       style: TextStyles.Text1,
                                      //       overflow: TextOverflow.ellipsis,
                                      //     ),
                                      //   ),
                                      // ),
                                      Expanded(
                                        child: Text(
                                          controller.selectedFileName.value!,
                                          //style: TextStyles.Text1,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),

                                      Container(
                                        width: 70,
                                        height: 80,
                                        child: GestureDetector(
                                          onTap: controller.removeSelectedFile,
                                          child: Icon(
                                            Icons.close,
                                            color: Colors.red,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          )
                        : GestureDetector(
                            onTap: controller.openFileExplorer,
                            child: Container(
                              width: MediaQuery.of(context).size.width,
                              height: 80,
                              decoration: BoxDecoration(
                                color: Color(0xFFEFF1F6),
                                borderRadius: BorderRadius.circular(5),
                                border: Border.all(
                                  color: Colors.grey.withOpacity(0.1),
                                  width: 1.0,
                                ),
                              ),
                              child: Padding(
                                padding: const EdgeInsets.all(10.0),
                                child: DottedBorder(
                                  color: AppColors.regcolor,
                                  dashPattern: [6, 3],
                                  strokeWidth: 1.0,
                                  borderType: BorderType.RRect,
                                  radius: Radius.circular(5),
                                  child: Row(
                                    children: [
                                      SizedBox(width: 20),
                                      Icon(Icons.file_upload_outlined),
                                      SizedBox(width: 20),
                                      Center(
                                        child: Text(
                                          'Upload Drivers License',
                                          //style: TextStyles.Text1,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                  ),
                ),
                   SizedBox(height: 16.h),
                Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 0.0),
                  child: Obx(
                    () => controller.selectedFileName.isNotEmpty
                        ? Container(
                            width: MediaQuery.of(context).size.width,
                            height: 80,
                            decoration: BoxDecoration(
                              color: Color(0xFFEFF1F6),
                              borderRadius: BorderRadius.circular(5),
                              border: Border.all(
                                color: Colors.grey.withOpacity(0.1),
                                width: 1.0,
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(10.0),
                              child: DottedBorder(
                                color: AppColors.regcolor,
                                dashPattern: [6, 3],
                                strokeWidth: 1.0,
                                borderType: BorderType.RRect,
                                radius: Radius.circular(5),
                                child: Container(
                                  width: MediaQuery.of(context).size.width,
                                  height: 80,
                                  decoration: BoxDecoration(
                                    color: Color(0xFFEFF1F6),
                                  ),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 64,
                                        height: 80,
                                        child: Icon(Icons.file_upload_outlined),
                                      ),
                                      // Expanded(
                                      //   child: Padding(
                                      //     padding: EdgeInsets.only(top: 10),
                                      //     child: Text(
                                      //       controller.selectedFileName.value!,
                                      //       style: TextStyles.Text1,
                                      //       overflow: TextOverflow.ellipsis,
                                      //     ),
                                      //   ),
                                      // ),
                                      Expanded(
                                        child: Text(
                                          controller.selectedFileName.value!,
                                          //style: TextStyles.Text1,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),

                                      Container(
                                        width: 70,
                                        height: 80,
                                        child: GestureDetector(
                                          onTap: controller.removeSelectedFile,
                                          child: Icon(
                                            Icons.close,
                                            color: Colors.red,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          )
                        : GestureDetector(
                            onTap: controller.openFileExplorer,
                            child: Container(
                              width: MediaQuery.of(context).size.width,
                              height: 80,
                              decoration: BoxDecoration(
                                color: Color(0xFFEFF1F6),
                                borderRadius: BorderRadius.circular(5),
                                border: Border.all(
                                  color: Colors.grey.withOpacity(0.1),
                                  width: 1.0,
                                ),
                              ),
                              child: Padding(
                                padding: const EdgeInsets.all(10.0),
                                child: DottedBorder(
                                  color: AppColors.regcolor,
                                  dashPattern: [6, 3],
                                  strokeWidth: 1.0,
                                  borderType: BorderType.RRect,
                                  radius: Radius.circular(5),
                                  child: Row(
                                    children: [
                                      SizedBox(width: 20),
                                      Icon(Icons.file_upload_outlined),
                                      SizedBox(width: 20),
                                      Center(
                                        child: Text(
                                          'Upload Original Registration',
                                          //style: TextStyles.Text1,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                  ),
                ),
                   SizedBox(height: 16.h),
                Padding(
  padding: const EdgeInsets.symmetric(horizontal: 0.0),
                  child: Obx(
                    () => controller.selectedFileName.isNotEmpty
                        ? Container(
                            width: MediaQuery.of(context).size.width,
                            height: 80,
                            decoration: BoxDecoration(
                              color: Color(0xFFEFF1F6),
                              borderRadius: BorderRadius.circular(5),
                              border: Border.all(
                                color: Colors.grey.withOpacity(0.1),
                                width: 1.0,
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(10.0),
                              child: DottedBorder(
                                color: AppColors.regcolor,
                                dashPattern: [6, 3],
                                strokeWidth: 1.0,
                                borderType: BorderType.RRect,
                                radius: Radius.circular(5),
                                child: Container(
                                  width: MediaQuery.of(context).size.width,
                                  height: 80,
                                  decoration: BoxDecoration(
                                    color: Color(0xFFEFF1F6),
                                  ),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 64,
                                        height: 80,
                                        child: Icon(Icons.file_upload_outlined),
                                      ),
                                      // Expanded(
                                      //   child: Padding(
                                      //     padding: EdgeInsets.only(top: 10),
                                      //     child: Text(
                                      //       controller.selectedFileName.value!,
                                      //       style: TextStyles.Text1,
                                      //       overflow: TextOverflow.ellipsis,
                                      //     ),
                                      //   ),
                                      // ),
                                      Expanded(
                                        child: Text(
                                          controller.selectedFileName.value!,
                                          //style: TextStyles.Text1,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),

                                      Container(
                                        width: 70,
                                        height: 80,
                                        child: GestureDetector(
                                          onTap: controller.removeSelectedFile,
                                          child: Icon(
                                            Icons.close,
                                            color: Colors.red,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          )
                        : GestureDetector(
                            onTap: controller.openFileExplorer,
                            child: Container(
                              width: MediaQuery.of(context).size.width,
                              height: 80,
                              decoration: BoxDecoration(
                                color: Color(0xFFEFF1F6),
                                borderRadius: BorderRadius.circular(5),
                                border: Border.all(
                                  color: Colors.grey.withOpacity(0.1),
                                  width: 1.0,
                                ),
                              ),
                              child: Padding(
                                padding: const EdgeInsets.all(10.0),
                                child: DottedBorder(
                                  color: AppColors.regcolor,
                                  dashPattern: [6, 3],
                                  strokeWidth: 1.0,
                                  borderType: BorderType.RRect,
                                  radius: Radius.circular(5),
                                  child: Row(
                                    children: [
                                      SizedBox(width: 20),
                                      Icon(Icons.file_upload_outlined),
                                      SizedBox(width: 20),
                                      Center(
                                        child: Text(
                                          'Upload Certification of Registration',
                                          //style: TextStyles.Text1,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                  ),
                ),
                   SizedBox(height: 16.h),
                Padding(
                padding: const EdgeInsets.symmetric(horizontal: 0.0),
                  child: Obx(
                    () => controller.selectedFileName.isNotEmpty
                        ? Container(
                            width: MediaQuery.of(context).size.width,
                            height: 80,
                            decoration: BoxDecoration(
                              color: Color(0xFFEFF1F6),
                              borderRadius: BorderRadius.circular(5),
                              border: Border.all(
                                color: Colors.grey.withOpacity(0.1),
                                width: 1.0,
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(10.0),
                              child: DottedBorder(
                                color: AppColors.regcolor,
                                dashPattern: [6, 3],
                                strokeWidth: 1.0,
                                borderType: BorderType.RRect,
                                radius: Radius.circular(5),
                                child: Container(
                                  width: MediaQuery.of(context).size.width,
                                  height: 80,
                                  decoration: BoxDecoration(
                                    color: Color(0xFFEFF1F6),
                                  ),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 64,
                                        height: 80,
                                        child: Icon(Icons.file_upload_outlined),
                                      ),
                                      // Expanded(
                                      //   child: Padding(
                                      //     padding: EdgeInsets.only(top: 10),
                                      //     child: Text(
                                      //       controller.selectedFileName.value!,
                                      //       style: TextStyles.Text1,
                                      //       overflow: TextOverflow.ellipsis,
                                      //     ),
                                      //   ),
                                      // ),
                                      Expanded(
                                        child: Text(
                                          controller.selectedFileName.value!,
                                          //style: TextStyles.Text1,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),

                                      Container(
                                        width: 70,
                                        height: 80,
                                        child: GestureDetector(
                                          onTap: controller.removeSelectedFile,
                                          child: Icon(
                                            Icons.close,
                                            color: Colors.red,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          )
                        : GestureDetector(
                            onTap: controller.openFileExplorer,
                            child: Container(
                              width: MediaQuery.of(context).size.width,
                              height: 80,
                              decoration: BoxDecoration(
                                color: Color(0xFFEFF1F6),
                                borderRadius: BorderRadius.circular(5),
                                border: Border.all(
                                  color: Colors.grey.withOpacity(0.1),
                                  width: 1.0,
                                ),
                              ),
                              child: Padding(
                                padding: const EdgeInsets.all(10.0),
                                child: DottedBorder(
                                  color: AppColors.regcolor,
                                  dashPattern: [6, 3],
                                  strokeWidth: 1.0,
                                  borderType: BorderType.RRect,
                                  radius: Radius.circular(5),
                                  child: Row(
                                    children: [
                                      SizedBox(width: 20),
                                      Icon(Icons.file_upload_outlined),
                                      SizedBox(width: 20),
                                      Center(
                                        child: Text(
                                          'Upload Vechicle Image',
                                          //style: TextStyles.Text1,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                  ),
                ),
                SizedBox(height: 24.h),
                ElevatedButton(
                  onPressed: () {
                    // Implement signup logic including base64 image upload
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.regcolor,
                    minimumSize: const Size(double.infinity, 50),
                  ),
                  child: const Text("Sign Up",
                      style: TextStyle(color: Colors.white)),
                ),
                SizedBox(height: 16.h),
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
                          style: TextStyle(
                              color: AppColors.regcolor,
                              fontWeight: FontWeight.bold,
                              fontSize: 14.sp),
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
