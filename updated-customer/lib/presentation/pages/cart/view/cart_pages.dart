import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/presentation/components/Textfield.dart';
import 'package:lagona_customer_app/presentation/components/location_modal.dart';
import 'package:lagona_customer_app/presentation/components/payment_modal.dart';
import 'package:lagona_customer_app/presentation/components/show_dialog.dart';
import 'package:lagona_customer_app/presentation/pages/cart/controller/cart_controller.dart';
import 'package:step_progress_indicator/step_progress_indicator.dart';
import 'dart:convert';

class CartPages extends GetView<CartController> with Helper {
  const CartPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
        appBar: AppBar(
          backgroundColor: AppColors.white,
          elevation: 0,
          leading: IconButton(
            icon: const Icon(Icons.arrow_back, color: Colors.black),
            onPressed: () {
              if (controller.currentStep.value == 2) {
                Get.back();
              } else if (controller.currentStep.value == 3) {
                controller.currentStep.value = 2;
              }
            },
          ),
          title: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Shopping Cart',
                style: TextStyle(
                  fontSize: 20.sp, 
                  color: Colors.black87,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
          ),
        ),
        body: SafeArea(
          child: Obx(() {
            return controller.CartItem.isEmpty
                ? Container(
                    child: Center(
                      child: Text("No Order"),
                    ),
                  )
                : Column(
                    children: [
                      // Progress Indicator
                      Padding(
                        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 8.h),
                        child: Obx(() {
                          return StepProgressIndicator(
                            totalSteps: 3,
                            currentStep: controller.currentStep.value,
                            size: 40.sp,
                            selectedColor: AppColors.regcolor,
                            unselectedColor: Colors.grey,
                            roundedEdges: Radius.circular(10.r),
                            customStep: (index, color, _) {
                              final stepLabels = [
                                'Menu',
                                'Cart',
                                'Check Out',
                              ];
                              return Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Container(
                                    width: 75.w,
                                    height: 5.h,
                                    decoration: BoxDecoration(
                                        color: color,
                                        borderRadius: BorderRadius.circular(5.r)),
                                  ),
                                  SizedBox(height: 4.h),
                                  Text(stepLabels[index],
                                      style: TextStyle(
                                          fontSize: 12.sp, color: Colors.black)),
                                ],
                              );
                            },
                          );
                        }),
                      ),
                      SizedBox(height: 10.h),
                      // Main Content
                      Expanded(
                        child: Obx(() {
                          if (controller.currentStep.value == 2) {
                            return ListView.builder(
                              padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 8.h),
                              itemCount: controller.CartItem.length,
                              itemBuilder: (context, index) {
                                var item = controller.CartItem[index];
                                return Container(
                                  margin: EdgeInsets.only(bottom: 12.h),
                                  decoration: BoxDecoration(
                                    color: Colors.white,
                                    borderRadius: BorderRadius.circular(12.r),
                                    border: Border.all(color: Colors.grey.shade200, width: 1),
                                    boxShadow: [
                                      BoxShadow(
                                        color: Colors.black.withOpacity(0.05),
                                        blurRadius: 8,
                                        offset: Offset(0, 2),
                                      ),
                                    ],
                                  ),
                                  child: Padding(
                                    padding: EdgeInsets.all(16.w),
                                    child: Row(
                                      children: [
                                        // Item Image
                                        Container(
                                          width: 80.w,
                                          height: 80.h,
                                          decoration: BoxDecoration(
                                            borderRadius: BorderRadius.circular(8.r),
                                            border: Border.all(color: Colors.grey.shade200),
                                          ),
                                          child: ClipRRect(
                                            borderRadius: BorderRadius.circular(8.r),
                                            child: safeBase64Decode(item.image) != null
                                                ? Image.memory(
                                                    safeBase64Decode(item.image)!,
                                                    fit: BoxFit.cover,
                                                  )
                                                : Container(
                                                    color: Colors.grey[300],
                                                    child: Icon(
                                                      Icons.image_not_supported,
                                                      color: Colors.grey[600],
                                                      size: 24,
                                                    ),
                                                  ),
                                          ),
                                        ),
                                        SizedBox(width: 16.w),
                                        // Item Details
                                        Expanded(
                                          child: Column(
                                            crossAxisAlignment: CrossAxisAlignment.start,
                                            children: [
                                              Text(
                                                item.name,
                                                style: TextStyle(
                                                  fontSize: 18.sp,
                                                  fontWeight: FontWeight.w600,
                                                  color: Colors.black87,
                                                ),
                                              ),
                                              SizedBox(height: 8.h),
                                              Text(
                                                '₱${item.total_price}',
                                                style: TextStyle(
                                                  fontSize: 16.sp,
                                                  color: AppColors.regcolor,
                                                  fontWeight: FontWeight.w500,
                                                ),
                                              ),
                                            ],
                                          ),
                                        ),
                                        // Quantity Controls
                                        Container(
                                          decoration: BoxDecoration(
                                            color: Colors.grey.shade50,
                                            borderRadius: BorderRadius.circular(25.r),
                                            border: Border.all(color: Colors.grey.shade300),
                                          ),
                                          child: Row(
                                            mainAxisSize: MainAxisSize.min,
                                            children: [
                                              IconButton(
                                                icon: Icon(
                                                  Icons.remove,
                                                  size: 20.sp,
                                                  color: int.parse(item.quantity) > 1 
                                                      ? Colors.grey.shade700 
                                                      : Colors.grey.shade400,
                                                ),
                                                onPressed: () => controller.decreaseQuantity(index),
                                                constraints: BoxConstraints(
                                                  minWidth: 40.w,
                                                  minHeight: 40.h,
                                                ),
                                              ),
                                              Container(
                                                width: 50.w,
                                                child: Center(
                                                  child: Text(
                                                    item.quantity,
                                                    style: TextStyle(
                                                      fontSize: 18.sp,
                                                      fontWeight: FontWeight.w600,
                                                      color: Colors.black87,
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              IconButton(
                                                icon: Icon(
                                                  Icons.add,
                                                  size: 20.sp,
                                                  color: AppColors.regcolor,
                                                ),
                                                onPressed: () => controller.increaseQuantity(index),
                                                constraints: BoxConstraints(
                                                  minWidth: 40.w,
                                                  minHeight: 40.h,
                                                ),
                                              ),
                                            ],
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                );
                              },
                            );
                          } else if (controller.currentStep.value == 3) {
                            return SingleChildScrollView(
                              padding: EdgeInsets.symmetric(horizontal: 16.w),
                              child: Column(
                                children: [
                                  SizedBox(height: 16.h),
                                  Container(
                                    height: 350.h,
                                    decoration: BoxDecoration(
                                      borderRadius: BorderRadius.circular(15.r),
                                      border: Border.all(
                                          color: Colors.grey.withOpacity(0.5),
                                          width: 1),
                                    ),
                                    child: Column(
                                      children: [
                                        Padding(
                                          padding: EdgeInsets.all(15.r),
                                          child: Row(
                                            mainAxisAlignment:
                                                MainAxisAlignment.spaceBetween,
                                            children: [
                                              Row(
                                                children: [
                                                  Icon(Icons.location_pin,
                                                      color: Colors.black,
                                                      size: 30.r),
                                                  SizedBox(width: 8.w),
                                                  Text(
                                                    "Delivery Address",
                                                    style: TextStyle(
                                                        color: Colors.black,
                                                        fontSize: 20.sp,
                                                        fontWeight:
                                                            FontWeight.bold),
                                                  ),
                                                ],
                                              ),
                                              GestureDetector(
                                                onTap: () {
                                                  showLocation(context);
                                                },
                                                child: Icon(
                                                  Icons.edit,
                                                  color: Colors.black,
                                                  size: 28.r,
                                                ),
                                              )
                                            ],
                                          ),
                                        ),
                                        Padding(
                                          padding: EdgeInsets.symmetric(
                                              horizontal: 15.w),
                                          child: Container(
                                            height: 170.h,
                                            decoration: BoxDecoration(
                                              borderRadius:
                                                  BorderRadius.circular(15.r),
                                              border: Border.all(
                                                  color: Colors.grey
                                                      .withOpacity(0.5),
                                                  width: 1),
                                            ),
                                            child: Stack(
                                              children: [
                                                Positioned.fill(
                                                  child: Obx(() {
                                                    final mapController =
                                                        MapController();
                                                    WidgetsBinding.instance
                                                        .addPostFrameCallback(
                                                            (_) {
                                                      mapController.move(
                                                          controller
                                                              .activelocation
                                                              .value,
                                                          17);
                                                    });

                                                    return FlutterMap(
                                                      mapController:
                                                          mapController,
                                                      options: MapOptions(
                                                        initialCenter:
                                                            controller
                                                                .activelocation
                                                                .value,
                                                        initialZoom: 17,
                                                      ),
                                                      children: [
                                                        TileLayer(
                                                          urlTemplate:
                                                              'https://{s}.google.com/maps/vt?x={x}&y={y}&z={z}&s=Ga',
                                                          subdomains: [
                                                            'mt0',
                                                            'mt1',
                                                            'mt2',
                                                            'mt3'
                                                          ],
                                                        ),
                                                        MarkerLayer(
                                                          markers: [
                                                            Marker(
                                                              point: controller
                                                                  .activelocation
                                                                  .value,
                                                              width: 50,
                                                              height: 50,
                                                              child: Icon(
                                                                Icons
                                                                    .location_on,
                                                                color:
                                                                    Colors.red,
                                                                size: 40,
                                                              ),
                                                            ),
                                                          ],
                                                        ),
                                                      ],
                                                    );
                                                  }),
                                                ),
                                              ],
                                            ),
                                          ),
                                        ),
                                        SizedBox(height: 10.h),
                                        Obx(() => Padding(
                                            padding: EdgeInsets.symmetric(
                                                horizontal: 15.w),
                                            child: Text(
                                                controller
                                                    .currentLocation.value,
                                                style: TextStyle(
                                                    color: Colors.black,
                                                    fontSize: 15.sp,
                                                    fontWeight:
                                                        FontWeight.w400),
                                                maxLines: 1,
                                                overflow:
                                                    TextOverflow.ellipsis))),
                                        Padding(
                                          padding: EdgeInsets.symmetric(
                                              vertical: 15.h, horizontal: 15.w),
                                          child: CustomInputField(
                                            controller: controller.noteC,
                                            hintText:
                                                "Note to rider - e.g. landmark",
                                            borderColor: AppColors.black,
                                          ),
                                        )
                                      ],
                                    ),
                                  ),
                                  SizedBox(height: 16.h),
                                  Obx(
                                    () => Container(
                                      decoration: BoxDecoration(
                                        borderRadius:
                                            BorderRadius.circular(15.r),
                                        border: Border.all(
                                            color: const Color.fromARGB(
                                                    255, 192, 101, 101)
                                                .withOpacity(0.5),
                                            width: 1),
                                      ),
                                      child: Column(
                                        mainAxisSize: MainAxisSize.min,
                                        children: [
                                          Padding(
                                            padding: EdgeInsets.all(15.r),
                                            child: Row(
                                              mainAxisAlignment:
                                                  MainAxisAlignment
                                                      .spaceBetween,
                                              children: [
                                                Text(
                                                  "Order Summary",
                                                  style: TextStyle(
                                                    color: Colors.black,
                                                    fontSize: 20.sp,
                                                    fontWeight: FontWeight.bold,
                                                  ),
                                                ),
                                              ],
                                            ),
                                          ),
                                          ListView.builder(
                                            shrinkWrap: true,
                                            physics:
                                                NeverScrollableScrollPhysics(),
                                            itemCount:
                                                controller.CartItem.length,
                                            itemBuilder: (context, index) {
                                              var item =
                                                  controller.CartItem[index];
                                              return Padding(
                                                padding: EdgeInsets.symmetric(
                                                    horizontal: 15.r,
                                                    vertical: 5.r),
                                                child: Row(
                                                  mainAxisAlignment:
                                                      MainAxisAlignment
                                                          .spaceBetween,
                                                  children: [
                                                    Text(
                                                      "${item.quantity}x ${item.name}",
                                                      style: TextStyle(
                                                          fontSize: 16.sp,
                                                          color: Colors.black),
                                                    ),
                                                    Text(
                                                      "\₱${item.total_price}",
                                                      style: TextStyle(
                                                          fontSize: 16.sp,
                                                          fontWeight:
                                                              FontWeight.bold),
                                                    ),
                                                  ],
                                                ),
                                              );
                                            },
                                          ),
                                          SizedBox(height: 20),
                                        ],
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            );
                          } else if (controller.currentStep.value == 4) {
                            return SingleChildScrollView(
                              padding: EdgeInsets.symmetric(horizontal: 16.w),
                              child: Column(
                                children: [
                                  SizedBox(height: 16.h),
                                  Container(
                                    height: 500.h,
                                    decoration: BoxDecoration(
                                      borderRadius: BorderRadius.circular(15.r),
                                      border: Border.all(
                                          color: Colors.grey.withOpacity(0.5),
                                          width: 1),
                                    ),
                                    child: Column(
                                      children: [
                                        Padding(
                                          padding: EdgeInsets.all(15.r),
                                          child: Row(
                                            mainAxisAlignment:
                                                MainAxisAlignment.spaceBetween,
                                            children: [
                                              Row(
                                                children: [
                                                  Icon(Icons.motorcycle,
                                                      color: Colors.black,
                                                      size: 30.r),
                                                  SizedBox(width: 8.w),
                                                  Text(
                                                    "Wait for delivery",
                                                    style: TextStyle(
                                                        color: Colors.black,
                                                        fontSize: 20.sp,
                                                        fontWeight:
                                                            FontWeight.bold),
                                                  ),
                                                ],
                                              ),
                                            ],
                                          ),
                                        ),
                                        Padding(
                                          padding: EdgeInsets.symmetric(
                                              horizontal: 15.w),
                                          child: Container(
                                            height: 400.h,
                                            decoration: BoxDecoration(
                                              borderRadius:
                                                  BorderRadius.circular(15.r),
                                              border: Border.all(
                                                  color: Colors.grey
                                                      .withOpacity(0.5),
                                                  width: 1),
                                            ),
                                            child: Stack(
                                              children: [
                                                Positioned.fill(
                                                  child: Obx(() {
                                                    final mapController =
                                                        MapController();
                                                    WidgetsBinding.instance
                                                        .addPostFrameCallback(
                                                            (_) {
                                                      mapController.move(
                                                          controller
                                                              .activelocation
                                                              .value,
                                                          17);
                                                    });

                                                    return FlutterMap(
                                                      mapController:
                                                          mapController,
                                                      options: MapOptions(
                                                        initialCenter:
                                                            controller
                                                                .activelocation
                                                                .value,
                                                        initialZoom: 12,
                                                      ),
                                                      children: [
                                                        TileLayer(
                                                          urlTemplate:
                                                              'https://{s}.google.com/maps/vt?x={x}&y={y}&z={z}&s=Ga',
                                                          subdomains: [
                                                            'mt0',
                                                            'mt1',
                                                            'mt2',
                                                            'mt3'
                                                          ],
                                                        ),
                                                      ],
                                                    );
                                                  }),
                                                ),
                                              ],
                                            ),
                                          ),
                                        ),
                                        SizedBox(height: 10.h),
                                      ],
                                    ),
                                  ),
                                  SizedBox(height: 16.h),
                                  Obx(
                                    () => Container(
                                      decoration: BoxDecoration(
                                        borderRadius:
                                            BorderRadius.circular(15.r),
                                        border: Border.all(
                                            color: Colors.grey.withOpacity(0.5),
                                            width: 1),
                                      ),
                                      child: Column(
                                        mainAxisSize: MainAxisSize.min,
                                        children: [
                                          Padding(
                                            padding: EdgeInsets.all(15.r),
                                            child: Row(
                                              mainAxisAlignment:
                                                  MainAxisAlignment
                                                      .spaceBetween,
                                              children: [
                                                Text(
                                                  "Order Summary",
                                                  style: TextStyle(
                                                    color: Colors.black,
                                                    fontSize: 20.sp,
                                                    fontWeight: FontWeight.bold,
                                                  ),
                                                ),
                                              ],
                                            ),
                                          ),
                                          ListView.builder(
                                            shrinkWrap: true,
                                            physics:
                                                NeverScrollableScrollPhysics(),
                                            itemCount:
                                                controller.CartItem.length,
                                            itemBuilder: (context, index) {
                                              var item =
                                                  controller.CartItem[index];
                                              return Padding(
                                                padding: EdgeInsets.symmetric(
                                                    horizontal: 15.r,
                                                    vertical: 5.r),
                                                child: Row(
                                                  mainAxisAlignment:
                                                      MainAxisAlignment
                                                          .spaceBetween,
                                                  children: [
                                                    Text(
                                                      "${item.quantity}x ${item.name}",
                                                      style: TextStyle(
                                                          fontSize: 16.sp,
                                                          color: Colors.black),
                                                    ),
                                                    Text(
                                                      "\₱${item.total_price}",
                                                      style: TextStyle(
                                                          fontSize: 16.sp,
                                                          fontWeight:
                                                              FontWeight.bold),
                                                    ),
                                                  ],
                                                ),
                                              );
                                            },
                                          ),
                                          SizedBox(height: 20),
                                        ],
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            );
                          } else {
                            return SizedBox.shrink();
                          }
                        }),
                      ),
                      // Bottom Section
                      Container(
                        padding: EdgeInsets.fromLTRB(16.w, 16.h, 16.w, 16.h + MediaQuery.of(context).padding.bottom),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.only(
                            topLeft: Radius.circular(20.r),
                            topRight: Radius.circular(20.r),
                          ),
                          boxShadow: [
                            BoxShadow(
                              color: Colors.black.withOpacity(0.1),
                              blurRadius: 10,
                              offset: Offset(0, -2),
                            ),
                          ],
                        ),
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            // Voucher Section
                            Container(
                              padding: EdgeInsets.symmetric(horizontal: 12.w, vertical: 8.h),
                              decoration: BoxDecoration(
                                color: Colors.grey.shade50,
                                borderRadius: BorderRadius.circular(8.r),
                                border: Border.all(color: Colors.grey.shade200),
                              ),
                              child: Row(
                                children: [
                                  Icon(
                                    Icons.local_offer_outlined,
                                    color: AppColors.regcolor,
                                    size: 18.sp,
                                  ),
                                  SizedBox(width: 8.w),
                                  Expanded(
                                    child: Text(
                                      'Add voucher or promo code',
                                      style: TextStyle(
                                        fontSize: 13.sp,
                                        color: Colors.grey.shade600,
                                      ),
                                    ),
                                  ),
                                  Icon(
                                    Icons.arrow_forward_ios,
                                    color: Colors.grey.shade400,
                                    size: 14.sp,
                                  ),
                                ],
                              ),
                            ),
                            SizedBox(height: 16.h),
                            // Pricing Section
                            Obx(() {
                              double totalPrice = controller.CartItem.fold(
                                0.0,
                                (sum, item) =>
                                    sum + double.parse(item.total_price),
                              );

                              controller.totalorder.value =
                                  totalPrice.toString();

                              return Column(
                                children: [
                                  // Item Total
                                  Row(
                                    mainAxisAlignment:
                                        MainAxisAlignment.spaceBetween,
                                    children: [
                                      Text(
                                        'Item Total',
                                        style: TextStyle(
                                          fontSize: 16.sp,
                                          color: Colors.grey.shade600,
                                        ),
                                      ),
                                      Text(
                                        '₱${totalPrice.toStringAsFixed(2)}',
                                        style: TextStyle(
                                          fontSize: 16.sp,
                                          fontWeight: FontWeight.w500,
                                          color: Colors.black87,
                                        ),
                                      ),
                                    ],
                                  ),
                                  SizedBox(height: 12.h),
                                  // Delivery Fee
                                  Obx(
                                    () => Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Text(
                                          'Delivery Fee',
                                          style: TextStyle(
                                            fontSize: 16.sp,
                                            color: Colors.grey.shade600,
                                          ),
                                        ),
                                        Text(
                                          '₱${controller.delivery_fee.value}',
                                          style: TextStyle(
                                            fontSize: 16.sp,
                                            fontWeight: FontWeight.w500,
                                            color: Colors.black87,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                  SizedBox(height: 16.h),
                                  // Divider
                                  Divider(
                                    color: Colors.grey.shade300,
                                    thickness: 1,
                                  ),
                                  SizedBox(height: 16.h),
                                  // Total
                                  Row(
                                    mainAxisAlignment:
                                        MainAxisAlignment.spaceBetween,
                                    children: [
                                      Text(
                                        'Total',
                                        style: TextStyle(
                                          fontSize: 18.sp,
                                          fontWeight: FontWeight.w600,
                                          color: Colors.black87,
                                        ),
                                      ),
                                      Obx(() {
                                        controller.totalorders.value =
                                            (totalPrice +
                                                    num.parse(controller
                                                        .delivery_fee.value))
                                                .toString();
                                        return Text(
                                          '₱${controller.totalorders.value}',
                                          style: TextStyle(
                                            fontSize: 20.sp,
                                            fontWeight: FontWeight.w700,
                                            color: AppColors.regcolor,
                                          ),
                                        );
                                      }),
                                    ],
                                  ),
                                ],
                              );
                            }),
                            SizedBox(height: 24.h),
                            // Checkout Button
                            GestureDetector(
                              onTap: () {
                                if (controller.currentStep.value == 1) {
                                  controller.currentStep.value = 2;
                                } else if (controller.currentStep.value == 2) {
                                  controller.currentStep.value = 3;
                                } else if (controller.currentStep.value == 3) {
                                  if (controller.delivery_fee.value == '0') {
                                    ShowDialog(
                                      title: 'Oops!',
                                      text:
                                          'Please select address to place order.',
                                    );
                                  } else {
                                    controller.placeOrder();
                                  }
                                }
                              },
                              child: Container(
                                width: double.infinity,
                                height: 56.h,
                                decoration: BoxDecoration(
                                  color: AppColors.regcolor,
                                  borderRadius: BorderRadius.circular(12.r),
                                  boxShadow: [
                                    BoxShadow(
                                      color: AppColors.regcolor.withOpacity(0.3),
                                      blurRadius: 8,
                                      offset: Offset(0, 4),
                                    ),
                                  ],
                                ),
                                child: Center(
                                  child: Obx(() {
                                    return Text(
                                      controller.currentStep.value == 2
                                          ? 'Review Payment and Address'
                                          : controller.currentStep.value == 3
                                              ? 'Place Order'
                                              : 'Proceed to Checkout',
                                      style: TextStyle(
                                        color: Colors.white,
                                        fontSize: 18.sp,
                                        fontWeight: FontWeight.w600,
                                      ),
                                    );
                                  }),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  );
          }),
        ));
  }
}
