import 'dart:convert';
import 'package:shimmer/shimmer.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'dart:typed_data';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/components/add_order_modal.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_controller.dart';

class MerchantPages extends GetView<MerchantController> {
  const MerchantPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: AppColors.white,
        elevation: 0,
        automaticallyImplyLeading: false,
        leading: IconButton(
          icon: Icon(
            Icons.arrow_back,
            color: AppColors.black,
          ),
          onPressed: () {
            Get.offNamed('/home');
          },
        ),
        actions: [
          IconButton(
            icon: Icon(Icons.shopping_cart_outlined, color: AppColors.black),
            onPressed: () {
              Get.offNamed('/cart');
              controller.printOrder();
            },
          ),
        ],
      ),
      backgroundColor: AppColors.white,
      body: SingleChildScrollView(
        child: Obx(
          () => Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: EdgeInsets.all(16.w),
                child: Column(
                  children: [
                    ClipRRect(
                      borderRadius: BorderRadius.circular(8.r),
                      child: controller.merchant_logo.value.isEmpty
                          ? Shimmer.fromColors(
                              baseColor: Colors.grey[300]!,
                              highlightColor: Colors.grey[100]!,
                              child: Container(
                                height: 150.h,
                                width: double.infinity,
                                color: Colors.grey[300],
                              ),
                            )
                          : Image.memory(
                              base64Decode(controller.merchant_logo.value),
                              height: 150.h,
                              width: double.infinity,
                              fit: BoxFit.fill,
                            ),
                    ),

                    SizedBox(height: 16.h),
                    Text(
                      controller.merchant_name.value,
                      style: TextStyle(
                        fontSize: 24.sp,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    SizedBox(height: 8.h),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            Icon(Icons.star, color: Colors.orange),
                            SizedBox(width: 4.w), // Use ScreenUtil for spacing
                            Text('4.5'),
                          ],
                        ),
                        Text('30-40 mins'),
                      ],
                    ),
                    SizedBox(height: 8.h), // Use ScreenUtil for spacing
                    Text(
                      'Best food in town! Try our delicious menu.',
                      style: TextStyle(color: Colors.grey),
                    ),
                  ],
                ),
              ),
              // Divider(),
              // Container(
              //   padding: EdgeInsets.all(5.w),
              //   child: SingleChildScrollView(
              //     scrollDirection: Axis.horizontal,
              //     child: Row(
              //       mainAxisAlignment: MainAxisAlignment.start,
              //       children: [
              //         _buildCategoryItem("Burger"),
              //         _buildCategoryItem("Milk Tea"),
              //         _buildCategoryItem("Pizza"),
              //         _buildCategoryItem("Sushi"),
              //         _buildCategoryItem("Pasta"),
              //         _buildCategoryItem("Coffee"),
              //         _buildCategoryItem("Desserts"),
              //       ],
              //     ),
              //   ),
              // ),
              Divider(),
              _buildHeaderProducts('Items'),
              Obx(() => _buildProducts(controller.Item)),
              _buildHeaderProducts('Solo Meal'),
              Obx(() => _buildProducts(controller.Solo)),
              _buildHeaderProducts('Combo Meal'),
              _buildProducts(controller.Combo),
              _buildHeaderProducts('Extra'),
              _buildProducts(controller.Extra)
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildCategoryItem(String title) {
    return Padding(
        padding: EdgeInsets.symmetric(horizontal: 8.w), child: Text(title));
  }

  Widget _buildHeaderProducts(String title) {
    return Padding(
      padding: EdgeInsets.all(16.w),
      child: Text(
        title,
        style: TextStyle(fontSize: 20.sp, fontWeight: FontWeight.bold),
      ),
    );
  }

  Widget _buildProducts(List<dynamic> products) {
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
        itemCount: products.length,
        itemBuilder: (context, index) {
          final product = products[index];
          var logoBytes = Base64Decoder().convert(product.logo);
          return GestureDetector(
            onTap: () async {

              await controller.getitemdetails(product.solo_id);

              if (controller.ItemDetails.isNotEmpty) {
                // Get a new item each time (e.g., cycle through the list)
                var selectedItem = controller.ItemDetails[
                    controller.selectedIndex.value %
                        controller.ItemDetails.length];

                // Update index for the next selection
                controller.selectedIndex.value++;

                showAddOrder(context, selectedItem);
                print('selectedItem: $selectedItem');
              } else {
                print('Failed to load item details');
              }
            },
            child: Card(
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8.r),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.vertical(
                      top: Radius.circular(8.r),
                    ),
                    child: Image.memory(
                      logoBytes,
                      height: 135.h,
                      width: double.infinity,
                      fit: BoxFit.cover,
                    ),
                  ),
                  Padding(
                    padding: EdgeInsets.all(8.w),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              SizedBox(
                                width: double.infinity,
                                child: Text(
                                  product.solo_name,
                                  style: TextStyle(
                                    fontSize: 16.sp,
                                    fontWeight: FontWeight.bold,
                                  ),
                                  overflow: TextOverflow.ellipsis,
                                  maxLines: 1,
                                ),
                              ),
                              SizedBox(height: 4.h),
                              SizedBox(
                                width: double.infinity,
                                child: Text(
                                  '\₱${product.price}.00',
                                  overflow: TextOverflow.ellipsis,
                                  maxLines: 1,
                                ),
                              ),
                            ],
                          ),
                        ),
                        Container(
                          width: 40.w,
                          height: 40.h,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: AppColors.regcolor,
                          ),
                          child: Icon(
                            Icons.add,
                            color: Colors.white,
                            size: 24.sp,
                          ),
                        ),
                      ],
                    ),
                  )
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
