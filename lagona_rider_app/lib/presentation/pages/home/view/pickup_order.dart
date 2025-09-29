import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/home/controllers/home_controllers.dart';

class PickupOrder extends StatelessWidget {
  PickupOrder({super.key});
  final HomeControllers controller = Get.put(HomeControllers());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Pickup'),
        centerTitle: true,
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
      ),
      body: Padding(
        padding: EdgeInsets.all(16.w),
        child: Obx(() {
          if (controller.isLoading.value) {
            return Center(child: CircularProgressIndicator());
          }

          return Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                controller.merchantName.value,
                style: TextStyle(fontSize: 16.sp, fontWeight: FontWeight.bold),
              ),
              SizedBox(height: 12.h),

              // Order Card
              Container(
                height: 440.h,
                width: double.infinity,
                padding: EdgeInsets.all(12.w),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12.r),
                  boxShadow: [
                    BoxShadow(color: Colors.grey.shade300, blurRadius: 5),
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "Order Details",
                      style: TextStyle(
                          fontSize: 14.sp,
                          fontWeight: FontWeight.bold,
                          color: Colors.grey),
                    ),
                    SizedBox(height: 5.h),
                    Text(
                      controller.orderCode.value,
                      style:
                          TextStyle(fontSize: 16.sp, fontWeight: FontWeight.bold),
                    ),
                    Text(controller.customerName.value,
                        style: TextStyle(fontSize: 14.sp)),
                    Text("${controller.orderDetails.length} Item(s)",
                        style: TextStyle(fontSize: 14.sp)),
                    SizedBox(height: 5.h),
                    Text(
                      "Order",
                      style:
                          TextStyle(fontSize: 14.sp, fontWeight: FontWeight.bold),
                    ),
                    Expanded(
                      child: ListView.builder(
                        itemCount: controller.orderDetails.length,
                        itemBuilder: (context, index) {
                          var item = controller.orderDetails[index];
                          return ListTile(
                            contentPadding: EdgeInsets.symmetric(vertical: 4.h),
                            title: Text(
                              item['od_product_name'],
                              style: TextStyle(
                                  fontSize: 14.sp, fontWeight: FontWeight.bold),
                            ),
                            subtitle: Text(
                              "${item['od_quantity']} x ${item['od_order_category']}",
                              style:
                                  TextStyle(fontSize: 12.sp, color: Colors.grey),
                            ),
                            trailing: Text(
                              "₱${item['od_product_price']}",
                              style: TextStyle(
                                  fontSize: 14.sp, fontWeight: FontWeight.bold),
                            ),
                          );
                        },
                      ),
                    ),
                  ],
                ),
              ),
              SizedBox(height: 20.h),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: () {
                    controller.captureImage();
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.regcolor,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(8.r),
                    ),
                    padding: EdgeInsets.symmetric(vertical: 14.h),
                  ),
                  child: Text("Pickup",
                      style: TextStyle(fontSize: 16.sp, color: Colors.white)),
                ),
              ),
            ],
          );
        }),
      ),
    );
  }
}
