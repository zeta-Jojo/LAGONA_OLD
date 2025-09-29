 import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

 
 
    Widget DeliveredOrder() {
    return Expanded(
      child: ListView.builder(
        itemCount: 10,
        itemBuilder: (context, index) {
          return SizedBox(
            height: 180.h,
            child: Card(
              margin: EdgeInsets.symmetric(vertical: 5.h, horizontal: 20.w),
              shape: RoundedRectangleBorder(
                side: BorderSide(
                  color: Colors.grey.withOpacity(0.1),
                  width: 2.0,
                ),
                borderRadius: BorderRadius.circular(10.0),
              ),
              child: ListTile(
                contentPadding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 8.h),
                title: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        RichText(
                          text: TextSpan(
                            children: [
                              TextSpan(
                                text: "Order No: ",
                                style: TextStyle(fontSize: 14.sp, color: Colors.black),
                              ),
                              TextSpan(
                                text: "DHB3859",
                                style: TextStyle(fontSize: 14.sp, color: Colors.orange, fontWeight: FontWeight.bold),
                              ),
                            ],
                          ),
                        ),
                        Row(
                          children: [
                            Icon(Icons.calendar_today, size: 14.sp, color: Colors.black54),
                            SizedBox(width: 4.w),
                            Text(
                              "Aug 30, 2022 | 17:55 PM",
                              style: TextStyle(fontSize: 12.sp, color: Colors.black54),
                            ),
                          ],
                        ),
                      ],
                    ),
                    SizedBox(height: 4.h),
                    Text(
                      "Wendell Blanco",
                      style: TextStyle(fontSize: 16.sp, fontWeight: FontWeight.bold),
                    ),
                    SizedBox(height: 15.h),
                    Divider(),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          "Total",
                          style: TextStyle(fontSize: 14.sp, fontWeight: FontWeight.w600),
                        ),
                        Text(
                          "\₱1528.6",
                          style: TextStyle(fontSize: 16.sp, fontWeight: FontWeight.bold, color: Colors.black),
                        ),
                      ],
                    ),
                    SizedBox(height: 10.h),
                    Row(
                      children: [
                        // Expanded(
                        //   child: OutlinedButton(
                        //     onPressed: () {},
                        //     style: OutlinedButton.styleFrom(
                        //       padding: EdgeInsets.symmetric(vertical: 12.h),
                        //       shape: RoundedRectangleBorder(
                        //         borderRadius: BorderRadius.circular(8.r),
                        //       ),
                        //       side: BorderSide(color: Colors.orange),
                        //     ),
                        //     child: Text(
                        //       "VIEW",
                        //       style: TextStyle(fontSize: 14.sp, color: Colors.orange),
                        //     ),
                        //   ),
                        // ),
                        // SizedBox(width: 10.w),
                        Expanded(
                          child: ElevatedButton(
                            onPressed: () {},
                            style: ElevatedButton.styleFrom(
                              padding: EdgeInsets.symmetric(vertical: 12.h),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(8.r),
                              ),
                              backgroundColor: Colors.green,
                            ),
                            child: Text(
                              "View Details",
                              style: TextStyle(fontSize: 14.sp, color: Colors.white),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    );
  }