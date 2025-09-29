import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/controller/order_controller.dart';
import 'dart:convert';
import 'dart:typed_data';

class OrdersPages extends StatelessWidget with Helper {
  final OrderController orderController = Get.put(OrderController());

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 4,
      child: Scaffold(
        appBar: AppBar(
          title: FutureBuilder<String>(
            future: getfullname(),
            builder: (context, snapshot) {
              if (snapshot.connectionState == ConnectionState.waiting) {
                return const Text('Loading Merchant Name...');
              } else if (snapshot.hasError) {
                return const Text('Error');
              } else {
                return Text(snapshot.data ?? 'Merchant Name');
              }
            },
          ),
          backgroundColor: AppColors.regcolor,
          elevation: 0,
          automaticallyImplyLeading: false,
          actions: [
            IconButton(
              icon: const Icon(Icons.notifications_active_outlined),
              onPressed: () {
                Get.offNamed('/cart');
              },
            ),
            FutureBuilder<String>(
              future: getmerchantimage(),
              builder: (context, snapshot) {
                if (snapshot.connectionState == ConnectionState.waiting) {
                  return Padding(
                    padding: EdgeInsets.symmetric(horizontal: 8.w),
                    child: CircleAvatar(
                      radius: 16.r,
                      backgroundColor: Colors.grey[300],
                      child: const Icon(Icons.person, color: Colors.white),
                    ),
                  );
                } else if (snapshot.hasError ||
                    snapshot.data == null ||
                    snapshot.data!.isEmpty) {
                  return Padding(
                    padding: EdgeInsets.symmetric(horizontal: 8.w),
                    child: CircleAvatar(
                      radius: 16.r,
                      backgroundImage:
                          const AssetImage('assets/images/profile.jpg'),
                    ),
                  );
                } else {
                  Uint8List imageBytes = base64Decode(snapshot.data!);
                  return Padding(
                    padding: EdgeInsets.symmetric(horizontal: 8.w),
                    child: CircleAvatar(
                      radius: 16.r,
                      backgroundImage: MemoryImage(imageBytes),
                    ),
                  );
                }
              },
            ),
          ],
        ),
        body: Column(
          children: [
            TabBar(
              labelColor: Colors.black,
              unselectedLabelColor: Colors.grey,
              indicatorColor: AppColors.regcolor,
              onTap: (index) => orderController.onTabChanged(index),
              tabs: const [
                Tab(text: "Pending"),
                Tab(text: "To Approve"),
                Tab(text: "To Out"),
                Tab(text: "Completed"),
              ],
            ),
            Expanded(
              child: TabBarView(
                children: [
                  OrderList(
                      orderController.pendingOrders, "No pending orders."),
                  OrderList(orderController.toApprovedOrders,
                      "No orders to approve."),
                  OrderList(orderController.toOutOrders, "No orders to out."),
                  OrderList(
                      orderController.completeOrders, "No completed orders."),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class OrderList extends StatelessWidget with Helper {
  final RxList<Map<String, dynamic>> orders;
  final String emptyMessage;
  final OrderController orderController = Get.find<OrderController>();

  OrderList(this.orders, this.emptyMessage);

  @override
  Widget build(BuildContext context) {
    return Obx(() {
      if (orders.isEmpty) {
        return Center(child: Text(emptyMessage));
      }
      return ListView.builder(
        itemCount: orders.length,
        itemBuilder: (context, index) {
          final order = orders[index];
          return Obx(() {
            int selectedTab = orderController.selectedTabIndex.value;

            return Card(
              margin: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(10),
              ),
              elevation: 3,
              child: Padding(
                padding: const EdgeInsets.all(10.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    /// **Order Info**
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text("Order No: ${order["order_code"]}",
                            style: TextStyle(
                                fontWeight: FontWeight.bold,
                                color: Colors.orange)),
                        Row(
                          children: [
                            Icon(Icons.calendar_today,
                                size: 14, color: Colors.grey),
                            SizedBox(width: 5),
                            Text(order["mc_create_date"] ?? "",
                                style: TextStyle(color: Colors.grey)),
                          ],
                        ),
                      ],
                    ),
                    SizedBox(height: 5),

                    /// **Fullname**
                    Text(order["fullname"] ?? "Unknown",
                        style: TextStyle(
                            fontSize: 16, fontWeight: FontWeight.bold)),
                    SizedBox(height: 5),

                    /// **Total Amount**
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text("Total",
                            style: TextStyle(fontSize: 14, color: Colors.grey)),
                        Text("₱${order["order_total"]}",
                            style: TextStyle(
                                fontSize: 16, fontWeight: FontWeight.bold)),
                      ],
                    ),
                    SizedBox(height: 10),

                    /// **Buttons**
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        /// **View Button (Always Visible)**
                        OutlinedButton(
                          onPressed: () {
                            String orderId = order["order_id"].toString();
                            orderController.fetchOrderDetails(orderId);
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: AppColors.regcolor,
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(8),
                            ),
                          ),
                          child: const Text("View",
                              style: TextStyle(color: Colors.white)),
                        ),

                        /// **Conditional Buttons based on Tab Selection**
                        if (selectedTab == 0) // Pending Tab
                          ElevatedButton(
                            onPressed: () {
                              String orderId = order["order_id"].toString();
                              if (order["has_rider"] == 1) {
                                print(
                                    "Proceed to payment for Order ID: $orderId");
                                orderController.fetchPaymentDetails(orderId);
                              } else {
                                print("Find rider for Order ID: $orderId");
                                orderController.fetchAndAssignRider(orderId);
                              }
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.green,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(8),
                              ),
                            ),
                            child: Text(order["has_rider"] == 1
                                ? "Send Payment"
                                : "Find Rider"),
                          )
                        else if (selectedTab == 1)
                          ElevatedButton(
                            onPressed: () {
                              String orderId = order["order_id"].toString();
                              print("View Payment for Order ID: $orderId");
                              orderController.viewPaidDetails(orderId);
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.blue,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(8),
                              ),
                            ),
                            child: const Text("View Payment"),
                          )
                        else if (selectedTab == 2) 
                          ElevatedButton(
                            onPressed: () {
                              String orderId = order["order_id"].toString();
                              print("Rider Out for Order ID: $orderId");
                              orderController.checkOrder(orderId);
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.orange,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(8),
                              ),
                            ),
                            child: const Text("Rider Out"),
                          )
                        else if (selectedTab == 3) 
                          Container(),
                      ],
                    ),
                  ],
                ),
              ),
            );
          });
        },
      );
    });
  }
}
