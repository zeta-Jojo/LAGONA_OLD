import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/domain/api_provider/order_api.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/domain/api_provider/order_api.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'dart:convert';
import 'dart:typed_data';

class OrderController extends GetxController with Helper {
  var selectedTabIndex = 0.obs;

  var pendingOrders = <Map<String, dynamic>>[].obs;
  var toApprovedOrders = <Map<String, dynamic>>[].obs;
  var toOutOrders = <Map<String, dynamic>>[].obs;
  var completeOrders = <Map<String, dynamic>>[].obs;
  var orderDetails = <Map<String, dynamic>>[].obs;
  var isLoadingOrderDetails = false.obs;
  var isLoadingRiderDetails = false.obs;
  var isLoadingPaymentDetails = false.obs;
  var paymentDetails = <Map<String, dynamic>>[].obs;
  var selectedOrderDetails = <Map<String, dynamic>>[].obs;
  var isLoadingPaidDetails = false.obs;
  var paidDetails = <Map<String, dynamic>>[].obs;

  var isLoadingCheckOrder = false.obs;
  var checkOrderDetails = <Map<String, dynamic>>[].obs;

  final TextEditingController amountC = TextEditingController();

  @override
  void onInit() {
    super.onInit();
    fetchPendingOrders();
  }

  void onTabChanged(int index) {
    selectedTabIndex.value = index;

    switch (index) {
      case 0:
        fetchPendingOrders();
        break;
      case 1:
        fetchToApprovedOrders();
        break;
      case 2:
        fetchToOutOrders();
        break;
      case 3:
        fetchToCompleteOrders();
        break;
    }
  }

  Future<void> fetchPendingOrders() async {
    await fetchOrders(() => OrderApi().getpending(), pendingOrders);
  }

  Future<void> fetchToApprovedOrders() async {
    await fetchOrders(() => OrderApi().gettoapproved(), toApprovedOrders);
  }

  Future<void> fetchToOutOrders() async {
    await fetchOrders(() => OrderApi().gettoout(), toOutOrders);
  }

  Future<void> fetchToCompleteOrders() async {
    await fetchOrders(() => OrderApi().getcomplete(), completeOrders);
  }

  Future<void> fetchOrders(Future<dynamic> Function() apiCall,
      RxList<Map<String, dynamic>> targetList) async {
    try {
      final response = await apiCall();

      if (response.message == 'success') {
        targetList
            .assignAll(response.result.map<Map<String, dynamic>>((orderInfo) {
          return {
            "fullname": orderInfo['fullname'] ?? '',
            "order_code": orderInfo['order_code'] ?? '',
            "order_id": orderInfo['order_id'] ?? '',
            "order_total": orderInfo['order_total'] ?? 0,
            "mc_create_date": orderInfo['mc_create_date'] ?? '',
            "has_rider": orderInfo['has_rider'] ?? 0,
          };
        }).toList());
      } else {
        print('API Error: ${response.message}');
      }
    } catch (e) {
      print('Fetch Orders Error: $e');
    }
  }

  Future<void> fetchOrderDetails(String orderId) async {
    try {
      isLoadingOrderDetails(true);
      final response = await OrderApi().getvieworder(orderId);
      if (response.message == 'success' && response.result.isNotEmpty) {
        orderDetails
            .assignAll(response.result.map<Map<String, dynamic>>((order) {
          return {
            "product_name": order["product_name"] ?? "Unknown",
            "quantity": order["quantity"] ?? 0,
            "product_price":
                double.tryParse(order["product_price"].toString()) ?? 0.0,
            "product_image": order["product_image"] ?? "",
            "status": order["status"] ?? "Pending",
          };
        }).toList());
        showOrderDetailsModal(orderId);
      } else {
        orderDetails.clear();
        Get.snackbar("Error", response.message);
      }
    } catch (e) {
      orderDetails.clear();
      Get.snackbar("Error", "Failed to fetch order details");
    } finally {
      isLoadingOrderDetails(false);
    }
  }

  void showOrderDetailsModal(String orderId) {
    if (orderDetails.isEmpty) {
      return;
    }

    Get.dialog(
      AlertDialog(
        title: Text("Order Details"),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: orderDetails.map((order) {
              return Card(
                margin: EdgeInsets.symmetric(vertical: 5),
                child: ListTile(
                  leading: order["product_image"].isNotEmpty
                      ? decodeBase64Image(order["product_image"])
                      : Icon(Icons.image, size: 50),
                  title: Text(order["product_name"] ?? "Unknown Product"),
                  subtitle: Text("Quantity: ${order["quantity"]}\n"
                      "Price: \$${order["product_price"]}"),
                  trailing: Text(order["status"] ?? "Pending"),
                ),
              );
            }).toList(),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Get.back(),
            child: Text("Close"),
          ),
        ],
      ),
    );
  }

  Widget decodeBase64Image(String base64String) {
    try {
      Uint8List bytes = base64Decode(base64String);
      return Image.memory(bytes, width: 50, height: 50, fit: BoxFit.cover);
    } catch (e) {
      return Icon(Icons.broken_image, size: 50);
    }
  }

  Future<void> fetchAndAssignRider(String orderId) async {
    if (isLoadingRiderDetails.value) return;

    try {
      isLoadingRiderDetails(true);
      final response = await OrderApi().findassignrider(orderId);
      if (response.status == 200 &&
          response.message.toLowerCase() == 'success') {
        Get.snackbar(
          "Success",
          "Rider assigned successfully!",
          snackPosition: SnackPosition.TOP,
          backgroundColor: Colors.green,
          colorText: Colors.white,
          duration: Duration(seconds: 3),
        );
      } else {
        Get.snackbar(
          "Error",
          response.message ?? "Unknown error occurred.",
          snackPosition: SnackPosition.TOP,
          backgroundColor: Colors.yellow,
          colorText: Colors.black,
          duration: Duration(seconds: 3),
        );
      }
    } catch (e, stacktrace) {
      Get.snackbar("Error", "Failed to fetch rider details: $e");
    } finally {
      isLoadingRiderDetails(false);
    }
  }

  Future<void> fetchPaymentDetails(String orderId) async {
    try {
      isLoadingPaymentDetails(true);
      final response = await OrderApi().orderreadytopay(orderId);
      if (response.message == 'success' && response.result.isNotEmpty) {
        paymentDetails
            .assignAll(response.result.map<Map<String, dynamic>>((order) {
          return {
            "rider_code": order["rider_code"] ?? "Unknown",
            "fullname": order["fullname"] ?? 0,
            "order_total":
                double.tryParse(order["order_total"].toString()) ?? 0.0,
            "rider_selfie": order["rider_selfie"] ?? "",
          };
        }).toList());
        paymentDetailsModal(orderId);
      } else {
        paymentDetails.clear();
        Get.snackbar("Error", response.message);
      }
    } catch (e) {
      paymentDetails.clear();
      Get.snackbar("Error", "Failed to fetch order details");
    } finally {
      isLoadingPaymentDetails(false);
    }
  }

  void paymentDetailsModal(String orderId) {
    if (paymentDetails.isEmpty) {
      return;
    }
    Get.dialog(
      AlertDialog(
        title: Text("Payment Details"),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: paymentDetails.map((order) {
              return Card(
                margin: EdgeInsets.symmetric(vertical: 5),
                child: ListTile(
                    leading: order["rider_selfie"].isNotEmpty
                        ? decodeBase64Image(order["rider_selfie"])
                        : Icon(Icons.image, size: 50),
                    title: Text(order["fullname"] ?? "Unknown fullname"),
                    subtitle: Text("Rider Code: ${order["rider_code"]}\n"
                        "Payment Total: \$${order["order_total"]}")),
              );
            }).toList(),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Get.back(),
            child: Text("Close"),
          ),
          TextButton(
            onPressed: () async {
              await sendPaymentNotif(orderId);
              Get.back();
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.green,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8),
              ),
            ),
            child: Text("Send Payment", style: TextStyle(color: Colors.white)),
          ),
        ],
      ),
    );
  }

  Future<void> sendPaymentNotif(String orderId) async {
    if (isLoadingPaymentDetails.value) return;

    try {
      isLoadingPaymentDetails(true);

      final response = await OrderApi().sendpaidnotif(orderId);

      print("API Response: ${response}");

      if (response.status == 200 &&
          response.message.toLowerCase() == 'success') {
        Get.closeAllSnackbars();

        WidgetsBinding.instance.addPostFrameCallback((_) {
          Get.snackbar(
            "Success",
            "Send Payment successfully!",
            snackPosition: SnackPosition.TOP,
            backgroundColor: Colors.green,
            colorText: Colors.white,
            duration: Duration(seconds: 3),
          );
        });

        onTabChanged(0);
      } else {
        print("Unexpected API Response: ${response.message}");
        WidgetsBinding.instance.addPostFrameCallback((_) {
          Get.snackbar(
            "Error",
            response.message ?? "Unknown error occurred.",
            snackPosition: SnackPosition.TOP,
            backgroundColor: Colors.yellow,
            colorText: Colors.black,
            duration: Duration(seconds: 3),
          );
        });
      }
    } catch (e, stacktrace) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        Get.snackbar("Error", "Failed to fetch rider details: $e");
      });
    } finally {
      isLoadingPaymentDetails(false);
    }
  }

  Future<void> viewPaidDetails(String orderId) async {
    try {
      isLoadingPaidDetails(true);
      final response = await OrderApi().getpayment(orderId);
      if (response.message == 'success' && response.result.isNotEmpty) {
        paidDetails
            .assignAll(response.result.map<Map<String, dynamic>>((order) {
          return {
            "paid_date": order["paid_date"] ?? "Unknown",
            "fullname": order["fullname"] ?? 0,
            "payment_screenshots": order["payment_screenshots"] ?? "",
          };
        }).toList());
        paidDetailsModal(orderId);
      } else {
        paidDetails.clear();
        Get.snackbar("Error", response.message);
      }
    } catch (e) {
      paidDetails.clear();
      Get.snackbar("Error", "Failed to fetch order details");
    } finally {
      isLoadingPaidDetails(false);
    }
  }

  void paidDetailsModal(String orderId) {
    if (paidDetails.isEmpty) {
      return;
    }
    Get.dialog(
      AlertDialog(
        title: Text("Payment Details"),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: paidDetails.map((order) {
              return Card(
                margin: EdgeInsets.symmetric(vertical: 5),
                child: ListTile(
                    leading: order["payment_screenshots"].isNotEmpty
                        ? decodeBase64Image(order["payment_screenshots"])
                        : Icon(Icons.image, size: 50),
                    title: Text(order["fullname"] ?? "Unknown fullname"),
                    subtitle: Text("Paid Date: ${order["paid_date"]}")),
              );
            }).toList(),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Get.back(),
            child: Text("Close"),
          ),
          TextButton(
            onPressed: () async {
              await approvePayment(orderId);
              Get.back();
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.green,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8),
              ),
            ),
            child:
                Text("Approve Payment", style: TextStyle(color: Colors.white)),
          ),
        ],
      ),
    );
  }

  Future<void> approvePayment(String orderId) async {
    if (isLoadingPaidDetails.value) return;

    try {
      isLoadingPaidDetails(true);

      final response = await OrderApi().approvepayment(orderId);
      if (response.status == 200 &&
          response.message.toLowerCase() == 'success') {
        Get.closeAllSnackbars();

        WidgetsBinding.instance.addPostFrameCallback((_) {
          Get.snackbar(
            "Success",
            "Send Payment successfully!",
            snackPosition: SnackPosition.TOP,
            backgroundColor: Colors.green,
            colorText: Colors.white,
            duration: Duration(seconds: 3),
          );
        });

        onTabChanged(1);
      } else {
        WidgetsBinding.instance.addPostFrameCallback((_) {
          Get.snackbar(
            "Error",
            response.message ?? "Unknown error occurred.",
            snackPosition: SnackPosition.TOP,
            backgroundColor: Colors.yellow,
            colorText: Colors.black,
            duration: Duration(seconds: 3),
          );
        });
      }
    } catch (e, stacktrace) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        Get.snackbar("Error", "Failed to fetch rider details: $e");
      });
    } finally {
      isLoadingPaidDetails(false);
    }
  }

  Future<void> checkOrder(String orderId) async {
    try {
      isLoadingCheckOrder(true);
      final response = await OrderApi().checkcomplete(orderId);

      if (response.message == 'success' && response.result.isNotEmpty) {
        checkOrderDetails
            .assignAll(response.result.map<Map<String, dynamic>>((order) {
          return {
            "order_code": order["order_code"] ?? "Unknown",
            "customer": order["customer"] ?? 0,
            "rider_code": order["rider_code"] ?? "",
            "rider": order["rider"] ?? "",
            "distance": order["distance"] ?? "",
            "del_fee": order["del_fee"] ?? "",
            "total": order["total"] ?? "",
            "orders": order["orders"] ?? [],
          };
        }).toList());

        riderOutModal(orderId);
      } else {
        checkOrderDetails.clear();
        Get.snackbar("Error", response.message);
      }
    } catch (e) {
      checkOrderDetails.clear();
      Get.snackbar("Error", "Failed to fetch order details");
    } finally {
      isLoadingCheckOrder(false);
    }
  }

  void riderOutModal(String orderId) {
    if (checkOrderDetails.isEmpty) {
      return;
    }
    var order = checkOrderDetails.first;
    var ordersList = order["orders"];

    Get.dialog(
      AlertDialog(
        title: Text("Order Details"),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text("Order Code: ${order["order_code"]}",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              Text("Customer: ${order["customer"]}"),
              Text("Rider: ${order["rider"]}"),
              Text("Rider Code: ${order["rider_code"]}"),
              Text("Distance: ${order["distance"]} km"),
              Text("Delivery Fee: ₱${order["del_fee"]}"),
              Text("Total: ₱${order["total"]}",
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              SizedBox(height: 10),
              Text("Ordered Items:",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              if (ordersList != null && ordersList is List)
                ...ordersList.map((item) {
                  return Card(
                    margin: EdgeInsets.symmetric(vertical: 5),
                    child: ListTile(
                      leading: (item["product_image"] != null &&
                              item["product_image"].isNotEmpty)
                          ? decodeBase64Image(item["product_image"])
                          : Icon(Icons.image, size: 50),
                      title: Text(item["product_name"] ?? "Unknown Product"),
                      subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text("Quantity: ${item["quantity"]}"),
                          Text("Price: ₱${item["product_price"]}"),
                          Text("Status: ${item["status"]}"),
                          Text("Created: ${item["create_date"]}"),
                        ],
                      ),
                    ),
                  );
                }).toList()
              else
                Text("No items found."),
            ],
          ),
        ),
        actionsAlignment: MainAxisAlignment.spaceBetween,
        actions: [
          TextButton(
            onPressed: () => Get.back(),
            child: Text("Close"),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: Colors.blue),
            onPressed: () async {
              try {
                await riderOut(orderId);
                Get.back();
              } catch (e) {}
            },
            child: Text("Rider Out", style: TextStyle(color: Colors.white)),
          ),
        ],
      ),
    );
  }

  Future<void> riderOut(String orderId) async {
    if (isLoadingCheckOrder.value) return;

    try {
      isLoadingCheckOrder(true);

      final response = await OrderApi().riderout(orderId);

      print("API Response: ${response}");

      if (response.status == 200 &&
          response.message.toLowerCase() == 'success') {
        Get.closeAllSnackbars();

        WidgetsBinding.instance.addPostFrameCallback((_) {
          Get.snackbar(
            "Success",
            "Rider Out successfully!",
            snackPosition: SnackPosition.TOP,
            backgroundColor: Colors.green,
            colorText: Colors.white,
            duration: Duration(seconds: 3),
          );
        });

        onTabChanged(2);
      } else {
        print("Unexpected API Response: ${response.message}");
        WidgetsBinding.instance.addPostFrameCallback((_) {
          Get.snackbar(
            "Error",
            response.message ?? "Unknown error occurred.",
            snackPosition: SnackPosition.TOP,
            backgroundColor: Colors.yellow,
            colorText: Colors.black,
            duration: Duration(seconds: 3),
          );
        });
      }
    } catch (e, stacktrace) {
      print("Fetch Rider Error: $e");
      print("Stacktrace: $stacktrace");
      WidgetsBinding.instance.addPostFrameCallback((_) {
        Get.snackbar("Error", "Failed to fetch rider details: $e");
      });
    } finally {
      isLoadingCheckOrder(false);
    }
  }
}
