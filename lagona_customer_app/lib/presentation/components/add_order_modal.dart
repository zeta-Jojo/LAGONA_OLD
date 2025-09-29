import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/data/model/merchant_model.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_controller.dart';

void showAddOrder(BuildContext context, ItemDetailsModel item) {
  final MerchantController merchantController = Get.find<MerchantController>();
  int quantity = 1;

  showModalBottomSheet(
    context: context,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(
        top: Radius.circular(20.r),
      ),
    ),
    builder: (BuildContext context) {
      return StatefulBuilder(
        builder: (BuildContext context, StateSetter setState) {
          return Material(
            elevation: 5,
            borderRadius: BorderRadius.vertical(
              top: Radius.circular(20.r),
            ),
            child: Container(
              padding: EdgeInsets.all(16.w),
              height: 500.h,
              child: Column(
                children: [
                  Container(
                    width: 100.w,
                    height: 5.h,
                    decoration: BoxDecoration(
                      color: Colors.black12,
                      borderRadius: BorderRadius.circular(10.r),
                    ),
                  ),
                  SizedBox(height: 10.h),
                  Flexible(
                    flex: 6,
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(8.r),
                      child: item.item_image.isNotEmpty
                          ? Image.memory(
                              base64Decode(item.item_image),
                              height: 275.h,
                              width: double.infinity,
                              fit: BoxFit.fill,
                              errorBuilder: (context, error, stackTrace) {
                                return Image.asset(
                                  'assets/neomatrix.png',
                                  height: 275.h,
                                  width: double.infinity,
                                  fit: BoxFit.fill,
                                );
                              },
                            )
                          : Image.asset(
                              'assets/neomatrix.png',
                              height: 275.h,
                              width: double.infinity,
                              fit: BoxFit.fill,
                            ),
                    ),
                  ),
                  SizedBox(height: 5.h),
                  Flexible(
                    flex: 2,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        SizedBox(height: 10.h),
                        Align(
                          alignment: Alignment.centerLeft,
                          child: Text(
                            item.item_name,
                            style: TextStyle(
                                fontSize: 20.sp, fontWeight: FontWeight.w500),
                            textAlign: TextAlign.left,
                          ),
                        ),
                        SizedBox(height: 10.h),
                        Align(
                          alignment: Alignment.centerLeft,
                          child: Text(
                            '₱ ${item.item_price}.00',
                            style: TextStyle(
                                fontSize: 14.sp, fontWeight: FontWeight.w500),
                            textAlign: TextAlign.left,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Divider(color: Colors.black26, thickness: 1),
                  SizedBox(height: 10.h),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      IconButton(
                        icon: Icon(Icons.remove, size: 30.sp),
                        onPressed: () {
                          setState(() {
                            if (quantity > 1) quantity--;
                          });
                        },
                      ),
                      Text(
                        '$quantity',
                        style: TextStyle(
                            fontSize: 18.sp, fontWeight: FontWeight.w500),
                      ),
                      IconButton(
                        icon: Icon(Icons.add, size: 30.sp),
                        onPressed: () {
                          setState(() {
                            quantity++;
                          });
                        },
                      ),
                      Container(
                        width: 175.w,
                        height: 40.h,
                        decoration: BoxDecoration(
                          color: AppColors.regcolor,
                          borderRadius: BorderRadius.circular(10.r),
                        ),
                        child: InkWell(
                          onTap: () {
                            print(item.merchant_id);
                            print(quantity);
                            merchantController.addToCart(item.item_name, item.merchant_id, item.item_id, quantity, item.item_price, item.item_image);
                            Get.back();
                          },
                          child: Center(
                            child: Text(
                              'Add to Cart',
                              style: TextStyle(
                                color: Colors.white,
                                fontSize: 16.sp,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      );
    },
  );
}
