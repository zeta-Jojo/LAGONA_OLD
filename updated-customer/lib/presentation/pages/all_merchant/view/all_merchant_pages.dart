import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/presentation/pages/all_merchant/controller/all_merchant_controller.dart';

class AllMerchantPages extends GetView<AllMerchantController> with Helper {
  const AllMerchantPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(controller.type.value),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        leading: IconButton(
          icon: Icon(
            Icons.arrow_back,
            color: AppColors.white,
          ),
          onPressed: () {
            Get.offNamed('/home');
          },
        ),
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            SizedBox(
              height: 20.h,
            ),
            Obx(() => _buildMerchant(controller.Merchant)),
            SizedBox(
              height: 10.h,
            ),
          ],
        ),
      ),
    );
  }

Widget _buildMerchant(List<dynamic> merchants) {
  return Padding(
    padding: EdgeInsets.symmetric(horizontal: 16.w),
    child: GridView.builder(
      shrinkWrap: true,
      physics: NeverScrollableScrollPhysics(),
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: 16.w,
        mainAxisSpacing: 16.h,
        childAspectRatio: 3 / 4,
      ),
      itemCount: merchants.length,
      itemBuilder: (context, index) {
        final merchant = merchants[index];

        return GestureDetector(
          onTap: () {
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
                    child: merchant.logo.isEmpty
                        ? Container(
                            width: 230.w,
                            height: 175.h,
                            color: Colors.grey[300],
                            child: Center(
                              child: CircularProgressIndicator(),
                            ),
                          )
                        : safeBase64Decode(merchant.logo) != null
                            ? Image.memory(
                                safeBase64Decode(merchant.logo)!,
                                fit: BoxFit.cover,
                                width: 230.w,
                                height: 175.h,
                                errorBuilder: (context, error, stackTrace) {
                                  return Container(
                                    width: 230.w,
                                    height: 175.h,
                                    color: Colors.grey[300],
                                    child: Icon(Icons.broken_image, size: 50),
                                  );
                                },
                              )
                            : Container(
                                width: 230.w,
                                height: 175.h,
                                color: Colors.grey[300],
                                child: Icon(Icons.image_not_supported, size: 50),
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
