import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/pages/cart/controller/cart_controller.dart';

void showLocation(BuildContext context) async {
  final CartController addressController = Get.put(CartController());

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
              height: 900.h,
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
                  Expanded(
                    flex: 6,
                    child: Container(
                      width: MediaQuery.of(context).size.width,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(10.r),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Align(
                            alignment: Alignment.centerLeft,
                            child: Text(
                              'Delivery Address',
                              style: TextStyle(
                                color: Colors.black,
                                fontSize: 18.sp,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                          SizedBox(height: 10.h),
                          Expanded(
                            child: Obx(() {
                              return ListView.builder(
                                itemCount:
                                    addressController.CustomerAddress.length,
                                itemBuilder: (context, index) {
                                  final address =
                                      addressController.CustomerAddress[index];
                                  return Padding(
                                    padding:
                                        EdgeInsets.symmetric(vertical: 5.h),
                                    child: ListTile(
                                      contentPadding: EdgeInsets.symmetric(
                                          horizontal: 10.w),
                                      leading: Obx(() => Radio<int>(
                                            value: index,
                                            groupValue: addressController
                                                .selectedAddress.value,
                                            onChanged: (value) {
                                              addressController.selectedAddress
                                                  .value = value!;
                                            },
                                          )),
                                      title: Text(
                                        address
                                            .address, // Display fetched address
                                        style: TextStyle(
                                          color: Colors.black,
                                          fontSize: 16.sp,
                                          fontWeight: FontWeight.bold,
                                        ),
                                      ),
                                      trailing: IconButton(
                                        icon: Icon(Icons.edit,
                                            color: Colors.black),
                                        onPressed: () {
                                          // Handle edit action
                                        },
                                      ),
                                    ),
                                  );
                                },
                              );
                            }),
                          ),
                          SizedBox(height: 10.h),
                          Align(
                            alignment: Alignment.centerLeft,
                            child: GestureDetector(
                              onTap: () {
                                Get.offNamed('/addaddress');
                              },
                              child: Text(
                                '+ Add a new address',
                                style: TextStyle(
                                  color: Colors.black,
                                  fontSize: 16.sp,
                                  fontWeight: FontWeight.w500,
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  Divider(
                    color: Colors.grey,
                    thickness: 1,
                    height: 20,
                  ),
                  Expanded(
                    flex: 1,
                    child: Container(
                      width: MediaQuery.of(context).size.width,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(10.r),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Container(
                            width: 165.w,
                            height: 55.h,
                            decoration: BoxDecoration(
                              color: AppColors.white,
                              borderRadius: BorderRadius.circular(10.r),
                              border: Border.all(
                                color: Colors.black,
                                width: 1,
                              ),
                            ),
                            child: InkWell(
                              onTap: () => Get.back(),
                              child: Center(
                                child: Text(
                                  'Cancel',
                                  style: TextStyle(
                                    color: Colors.black,
                                    fontSize: 16.sp,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                              ),
                            ),
                          ),
                          Container(
                            width: 165.w,
                            height: 55.h,
                            decoration: BoxDecoration(
                              color: AppColors.regcolor,
                              borderRadius: BorderRadius.circular(10.r),
                            ),
                            child: InkWell(
                              onTap: () {
              addressController. CartList();
                            
                                final selectedIndex =
                                    addressController.selectedAddress.value;
                                if (selectedIndex >= 0 &&
                                    selectedIndex <
                                        addressController
                                            .CustomerAddress.length) {
                                  final selectedAddress = addressController
                                      .CustomerAddress[selectedIndex];
                                
                                   addressController.fetchCartLocation(selectedAddress.latitude,selectedAddress.longitude, selectedAddress.address_id);
                                   addressController.calculatedelfee(selectedAddress.address_id);
                                } else {
                                  print("No address selected");
                                }
                                Get.back();
                               

                              },
                              child: Center(
                                child: Text(
                                  'Apply',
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
                    ),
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
