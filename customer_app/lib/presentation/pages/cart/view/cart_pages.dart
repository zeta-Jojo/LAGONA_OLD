import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/components/Textfield.dart';
import 'package:lagona_customer_app/presentation/components/location_modal.dart';
import 'package:lagona_customer_app/presentation/components/payment_modal.dart';
import 'package:lagona_customer_app/presentation/components/show_dialog.dart';
import 'package:lagona_customer_app/presentation/pages/cart/controller/cart_controller.dart';
import 'package:step_progress_indicator/step_progress_indicator.dart';
import 'dart:convert';

class CartPages extends GetView<CartController> {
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
                Get.offNamed('/home');
              } else if (controller.currentStep.value == 3) {
                controller.currentStep.value = 2;
              }
            },
          ),
          title: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Cart',
                  style: TextStyle(fontSize: 18.sp, color: Colors.black87)),
            ],
          ),
        ),
        body: Obx(() {
          return controller.CartItem.isEmpty
              ? Container(
                  child: Center(
                    child: Text("No Order"),
                  ),
                )
              : Column(
                  children: [
                    Obx(() {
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
                    SizedBox(height: 10.h),
                    Obx(() {
                      if (controller.currentStep.value == 2) {
                        return Expanded(
                          flex: 10,
                          child: ListView.builder(
                            itemCount: controller.CartItem.length,
                            itemBuilder: (context, index) {
                              var item = controller.CartItem[index];
                              return ListTile(
                                leading: Image.memory(
                                  base64Decode(item.image),
                                  width: 50.w,
                                  height: 80.h,
                                  fit: BoxFit.cover,
                                ),
                                title: Text(item.name,
                                    style: TextStyle(fontSize: 14.sp)),
                                subtitle: Text('₱${item.total_price}',
                                    style: TextStyle(fontSize: 12.sp)),
                                trailing: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    IconButton(
                                      icon: Icon(Icons.add, size: 20.sp),
                                      onPressed: () =>
                                          controller.increaseQuantity(index),
                                    ),
                                    Text(
                                      item.quantity,
                                      style: TextStyle(
                                          fontSize: 15.sp,
                                          fontWeight: FontWeight.w500),
                                    ),
                                    IconButton(
                                      icon: Icon(
                                        int.parse(item.quantity) > 1
                                            ? Icons.remove
                                            : Icons.delete,
                                        size: 20.sp,
                                        color: AppColors.red,
                                      ),
                                      onPressed: () =>
                                          controller.decreaseQuantity(index),
                                    ),
                                  ],
                                ),
                              );
                            },
                          ),
                        );
                      } else if (controller.currentStep.value == 3) {
                        return Expanded(
                          flex: 10,
                          child: SingleChildScrollView(
                            child: Column(
                              children: [
                                Padding(
                                  padding: EdgeInsets.all(10.r),
                                  child: Container(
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
                                ),
                                Obx(
                                  () => Padding(
                                    padding: EdgeInsets.all(10.r),
                                    child: Container(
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
                                ),
                              ],
                            ),
                          ),
                        );
                      } else if (controller.currentStep.value == 3) {
                        return Expanded(
                          flex: 10,
                          child: SingleChildScrollView(
                            child: Column(
                              children: [
                                Padding(
                                  padding: EdgeInsets.all(10.r),
                                  child: Container(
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
                                                  Icon(Icons.qr_code,
                                                      color: Colors.black,
                                                      size: 30.r),
                                                  SizedBox(width: 8.w),
                                                  Text(
                                                    "Payment",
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
                                                  PaymentQr(context);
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
                                            height: 250.h,
                                            decoration: BoxDecoration(
                                              borderRadius:
                                                  BorderRadius.circular(15.r),
                                              border: Border.all(
                                                color: Colors.grey
                                                    .withOpacity(0.5),
                                                width: 1,
                                              ),
                                            ),
                                            child: Center(
                                              child: ClipRRect(
                                                borderRadius:
                                                    BorderRadius.circular(15.r),
                                                child: Image.asset(
                                                  'assets/qr-code.png',
                                                  height: 700.h,
                                                  width: 700.w,
                                                  fit: BoxFit.fill,
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                        SizedBox(height: 10.h),
                                      ],
                                    ),
                                  ),
                                ),
                                Obx(
                                  () => Padding(
                                    padding: EdgeInsets.all(10.r),
                                    child: Container(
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
                                ),
                              ],
                            ),
                          ),
                        );
                      } else if (controller.currentStep.value == 4) {
                        return Expanded(
                          flex: 10,
                          child: SingleChildScrollView(
                            child: Column(
                              children: [
                                Padding(
                                  padding: EdgeInsets.all(10.r),
                                  child: Container(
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
                                                        // MarkerLayer(
                                                        //   markers: [
                                                        //     Marker(
                                                        //       point: controller
                                                        //           .activelocation.value,
                                                        //       width: 50,
                                                        //       height: 50,
                                                        //       child: Icon(
                                                        //         Icons.location_on,
                                                        //         color: Colors.red,
                                                        //         size: 40,
                                                        //       ),
                                                        //     ),
                                                        //   ],
                                                        // ),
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
                                ),
                                Obx(
                                  () => Padding(
                                    padding: EdgeInsets.all(10.r),
                                    child: Container(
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
                                ),
                              ],
                            ),
                          ),
                        );
                      } else {
                        return SizedBox.shrink();
                      }
                    }),
                    Flexible(
                      flex: 4,
                      child: Padding(
                        padding: EdgeInsets.symmetric(horizontal: 15.w),
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.start,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            SizedBox(height: 20.h),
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
                                  Row(
                                    mainAxisAlignment:
                                        MainAxisAlignment.spaceBetween,
                                    children: [
                                      Text('Item Total:',
                                          style: TextStyle(fontSize: 16.sp)),
                                      Text('₱${totalPrice.toStringAsFixed(2)}',
                                          style: TextStyle(fontSize: 16.sp)),
                                    ],
                                  ),
                                  SizedBox(height: 10.h),
                                  Obx(
                                    () => Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Text('Delivery Fee:',
                                            style: TextStyle(fontSize: 16.sp)),
                                        Text(
                                            '₱${controller.delivery_fee.value}',
                                            style: TextStyle(fontSize: 16.sp)),
                                      ],
                                    ),
                                  ),
                                  SizedBox(height: 10.h),
                                  Row(
                                    mainAxisAlignment:
                                        MainAxisAlignment.spaceBetween,
                                    children: [
                                      Text('Total:',
                                          style: TextStyle(fontSize: 16.sp)),
                                      Obx(() {
                                        controller.totalorders.value =
                                            (totalPrice +
                                                    num.parse(controller
                                                        .delivery_fee.value))
                                                .toString();
                                        return Text(
                                          '₱${controller.totalorders.value}',
                                          style: TextStyle(
                                            fontSize: 16.sp,
                                            fontWeight: FontWeight.w500,
                                          ),
                                        );
                                      }),
                                    ],
                                  ),
                                ],
                              );
                            }),
                            SizedBox(height: 15.h),
                            GestureDetector(
                              onTap: () {
                                if (controller.currentStep.value == 1) {
                                  controller.currentStep.value = 2;
                                } else if (controller.currentStep.value == 2) {
                                  controller.currentStep.value = 3;
                                } else if (controller.currentStep.value == 3) {
                                  if (controller.delivery_fee.value == '0') {
                                    controller.CartList();
                                    ShowDialog(
                                      title: 'Opps!',
                                      text:
                                          'Please select address to place order.',
                                    );
                                  } else {
                                    controller.placeOrder();
                                  }
                                }
                              },
                              child: Container(
                                width: MediaQuery.of(context).size.width,
                                height: 40.h,
                                decoration: BoxDecoration(
                                  color: AppColors.regcolor,
                                  borderRadius: BorderRadius.circular(10.r),
                                ),
                                child: Center(
                                  child: Obx(() {
                                    return Text(
                                      controller.currentStep.value == 2
                                          ? 'Review Payment and address'
                                          : controller.currentStep.value == 3
                                              ? 'Place order'
                                              : '',
                                      style: TextStyle(
                                        color: Colors.white,
                                        fontSize: 16.sp,
                                        fontWeight: FontWeight.bold,
                                      ),
                                    );
                                  }),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                );
        }));
  }
}
