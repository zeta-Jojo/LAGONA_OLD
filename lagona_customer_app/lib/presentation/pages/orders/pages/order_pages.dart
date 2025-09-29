import 'package:flutter/material.dart';
import 'package:flutter_multi_formatter/formatters/formatter_utils.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/components/add_order_modal.dart';
import 'package:lagona_customer_app/presentation/pages/orders/controller/order_controller.dart';
import 'package:lagona_customer_app/presentation/pages/orders/pages/order_details.dart';
import 'package:lagona_customer_app/presentation/pages/orders/pages/order_for_delivery.dart';
import 'package:lagona_customer_app/presentation/pages/orders/pages/order_pending.dart';
import 'package:lagona_customer_app/presentation/pages/orders/pages/order_showqrcode.dart';

class OrderPages extends GetView<OrderController> {
  const OrderPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Order'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
      ),
      body: Column(
        children: [
          Expanded(
  child: Obx(() => ListView.builder(
        itemCount: controller.Orderlist.length,
        itemBuilder: (context, index) {
          final order = controller.Orderlist[index];
          return SizedBox(
            height: 100.h,
            child: Card(
              margin: EdgeInsets.symmetric(vertical: 8.h, horizontal: 10.w),
              child: ListTile(
                onTap: () {
                  
                  print('orderid in pages ${order.order_id}');
                  print(order.order_id);
                  controller.order_id.value = order.order_id;
                  print('orderid in pages1 ${controller.order_id.value}');

                  if (order.status == "Pending") {
                    controller.order_id.value = order.order_id;
                    showorderPending(context);
                  } else if (order.status == "To Be Paid") {
                    controller.order_id.value = order.order_id;
                    showqrcode(context);
                  } else if (order.status == "Rider Out") {
                    controller.order_id.value = order.order_id;
                    fordelivery(context);
                  }
                  //showqrcode(context);
                  //controller.prints();
                },
                title: Row(
                  children: [
                    Container(
                      width: 200.w,
                      height: 80.w,
                      child: Padding(
                        padding: EdgeInsets.only(left: 15.0),
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            SizedBox(
                              width: double.infinity,
                              child: Text(
                                order.buisness_name,
                                style: TextStyle(
                                  fontWeight: FontWeight.bold,
                                  fontSize: 22.0,
                                ),
                                overflow: TextOverflow.ellipsis,
                                maxLines: 1,
                                softWrap: false,
                              ),
                            ),
                            Text(
                              '₱ ${toCurrencyString(order.total.toString())}',
                              style: TextStyle(
                                fontSize: 16.0,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
                trailing: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Container(
                      padding:
                          EdgeInsets.symmetric(vertical: 5.h, horizontal: 10.w),
                      decoration: BoxDecoration(
                        color: Colors.green,
                        borderRadius: BorderRadius.circular(8.0),
                      ),
                      child: Text(
                        order.status,
                        style: TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.bold,
                          fontSize: 16.0,
                        ),
                      ),
                    ),
                    SizedBox(height: 5.h),
                    GestureDetector(onTap: () {
                      print('orderid in pages ${order.order_id}');
                  print(order.order_id);
                  controller.order_id.value = order.order_id;
                  print('orderid in pages1 ${controller.order_id.value}');
                       controller.getorderdetails();
                      showorderdetails(context);
                     
                    }, child: Text(
                      "Order Details",
                      style: TextStyle(
                        fontSize: 14.0,
                        fontWeight: FontWeight.bold,
                        color: Colors.black54,
                      ),
                    ), ),
                   
                  ],
                ),
              ),
            ),
          );
        },
      )),
),

        ],
      ),
    );
  }
}
