import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/controllers/order_controller.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/view/delivered_order_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/view/pending_order_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/view/pickup_order_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/view/preparing_order_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/view/ready_order_pages.dart';

class OrdersPages extends StatelessWidget {
  const OrdersPages({super.key});

  @override
  Widget build(BuildContext context) {
    final OrderController controller = Get.put(OrderController());
    
    return Scaffold(
      appBar: AppBar(
        title: Text('Merchant Name'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(Icons.notifications_active_outlined),
            onPressed: () {
              Get.offNamed('/cart');
            },
          ),
          Padding(
            padding: EdgeInsets.symmetric(horizontal: 8.w),
            child: CircleAvatar(
              backgroundImage: AssetImage('assets/images/profile.jpg'),
              radius: 16.r,
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          // Status Selection Row
          Flexible(
            flex: 1,
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  _buildStatusContainer('Pending', Icons.new_releases, controller),
                  _buildStatusContainer('Preparing', Icons.new_releases, controller),
                  _buildStatusContainer('Ready', Icons.check, controller),
                  _buildStatusContainer('Pickup', Icons.local_shipping, controller),
                  _buildStatusContainer('Delivered', Icons.delivery_dining, controller),
                ],
              ),
            ),
          ),
          // Order List Display
          Flexible(
            flex: 9,
            child: Column(
              children: [
                Padding(
                  padding: EdgeInsets.only(left: 20, top: 20, bottom: 10),
                  child: Align(
                    alignment: Alignment.centerLeft,
                    child: Text(
                      'Orders',
                      style: TextStyle(
                        color: Colors.black87,
                        fontSize: 28.0,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ),
                ),
                // Dynamic Order List Display
                Obx(() {
                  switch (controller.selectedStatus.value) {
                    case 'Pending':
                      return PendingOrder();
                    case 'Preparing':
                      return PreparingOrder();
                    case 'Ready':
                      return ReadyOrder();
                    case 'Pickup':
                      return PickupOrder();
                    case 'Delivered':
                      return DeliveredOrder();
                    default:
                      return Container();
                  }
                }),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStatusContainer(String text, IconData icon, OrderController controller) {
    return GestureDetector(
      onTap: () => controller.setSelectedStatus(text),
      child: Obx(() {
        bool isSelected = controller.selectedStatus.value == text;
        return Container(
          margin: EdgeInsets.symmetric(horizontal: 5.0, vertical: 5.0),
          padding: EdgeInsets.all(10.0),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(10.0),
            color: isSelected ? Colors.orange : AppColors.regcolor,
          ),
          child: Row(
            children: [
              Icon(icon, color: Colors.white),
              SizedBox(width: 8.0),
              Text(
                text,
                style: TextStyle(color: Colors.white),
              ),
            ],
          ),
        );
      }),
    );
  }
}
