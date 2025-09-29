import 'package:dotted_border/dotted_border.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/components/showdialog.dart';
import 'package:lagona_merchant_app/presentation/components/textfield.dart';
import 'package:lagona_merchant_app/presentation/pages/wallet/controllers/wallet_controller.dart';

class WalletPages extends GetView<WalletController> {
  const WalletPages({super.key});

  @override
  Widget build(BuildContext context) {
    Get.put(WalletController());
    return Scaffold(
      appBar: AppBar(
        title: Text('Lagona Express'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(Icons.history_outlined),
            onPressed: () {
              //Get.offNamed('/cart');
              controller.wallet();
            },
          ),
        ],
      ),
      body: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Flexible(
            flex: 3,
            child: Container(
              child: Column(
                children: [
                  SizedBox(
                    height: 20,
                  ),
                  Text(
                    "Balance",
                    style: TextStyle(
                      color: Colors.black,
                      fontSize: 16.sp,
                      fontWeight: FontWeight.w400,
                    ),
                  ),
                  SizedBox(
                    height: 10,
                  ),
                  Obx(() => Text(
                        '₱ ${controller.totalwallet.value}',
                        style: TextStyle(
                          color: Colors.black,
                          fontSize: 30.sp,
                          fontWeight: FontWeight.bold,
                        ),
                      )),
                  SizedBox(
                    height: 20,
                  ),
                  Padding(
                      padding: EdgeInsets.symmetric(horizontal: 16.w),
                      child: GestureDetector(
                        onTap: () {
                          _loadhub(context);
                        },
                        child: Container(
                          height: 45.h,
                          width: double.infinity,
                          decoration: BoxDecoration(
                            color: AppColors.regcolor,
                            borderRadius: BorderRadius.circular(15),
                          ),
                          child: Center(
                            child: Text(
                              "Top Up",
                              style: TextStyle(
                                color: Colors.white,
                                fontSize: 22.sp,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          ),
                        ),
                      ))
                ],
              ),
            ),
          ),
          Flexible(
            flex: 8,
            child: Container(
              padding: EdgeInsets.symmetric(horizontal: 20.0),
              child: Column(
                children: [
                  Align(
                    alignment: Alignment.centerLeft,
                    child: Text(
                      "Transaction History",
                      style: TextStyle(
                        color: Colors.black,
                        fontSize: 18.sp,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ),
                  SizedBox(
                    height: 10,
                  ),
                  Expanded(
                    child: Obx(() => ListView.builder(
                          itemCount: controller.TopUp.length,
                          itemBuilder: (context, index) {
                            final topup = controller.TopUp[index];
                            return Container(
                              width: double.infinity,
                              margin: EdgeInsets.symmetric(vertical: 10.0),
                              padding: EdgeInsets.all(0.0),
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(12.0),
                              ),
                              child: Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        "\₱${topup.amount}",
                                        style: TextStyle(
                                            color: Colors.black,
                                            fontSize: 20.sp,
                                            fontWeight: FontWeight.bold),
                                      ),
                                      SizedBox(height: 5),
                                      Text(
                                        "Date: ${topup.create_date}",
                                        style: TextStyle(
                                            color: Colors.black87,
                                            fontSize: 16.sp),
                                      ),
                                    ],
                                  ),
                                  Container(
                                    padding: EdgeInsets.symmetric(
                                        vertical: 5.h, horizontal: 10.w),
                                    decoration: BoxDecoration(
                                      color: topup.reload_status == "Requested"
                                          ? Colors.orange
                                          : topup.reload_status == "Credited"
                                              ? Colors.green
                                              : Colors.black,
                                      borderRadius: BorderRadius.circular(8.0),
                                    ),
                                    child: Text(
                                      topup.reload_status,
                                      style: TextStyle(
                                        color: Colors.white,
                                        fontWeight: FontWeight.bold,
                                        fontSize: 16.0,
                                      ),
                                    ),
                                  ),
                                  // Text(
                                  //   "${topup.reload_status}",
                                  //   style: TextStyle(
                                  //     color: topup.reload_status == "Requested"
                                  //         ? Colors.orange
                                  //         : topup.reload_status == "Credited"
                                  //             ? Colors.green
                                  //             : Colors.black,
                                  //     fontSize: 16.sp,
                                  //     fontWeight: FontWeight.bold,
                                  //   ),
                                  // ),
                                ],
                              ),
                            );
                          },
                        )),
                  )
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  void _loadhub(context) {
    Get.bottomSheet(
      GetBuilder<WalletController>(
        builder: (controller) {
          return Container(
            height: 500,
            padding: EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.vertical(top: Radius.circular(10)),
            ),
            child: Column(
              children: [
                Text(
                  "Select Loading Station",
                  style: TextStyle(
                    color: Colors.black,
                    fontSize: 20.sp,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                SizedBox(height: 15),
                Expanded(
                    child: Obx(() => controller.LoadHub.isEmpty
                        ? Center(
                            child: CircularProgressIndicator()) // Show loader
                        : ListView.builder(
                            itemCount: controller.LoadHub.length,
                            itemBuilder: (context, index) {
                              final loadhub = controller.LoadHub[index];
                              return Container(
                                width: double.infinity,
                                margin: EdgeInsets.symmetric(
                                    vertical: 10.0, horizontal: 15.0),
                                padding: EdgeInsets.all(10.0),
                                decoration: BoxDecoration(
                                  borderRadius: BorderRadius.circular(12.0),
                                  border:
                                      Border.all(color: Colors.grey.shade300),
                                ),
                                child: Row(
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  children: [
                                    Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          loadhub.load_name,
                                          style: TextStyle(
                                            color: Colors.black,
                                            fontSize: 16.sp,
                                            fontWeight: FontWeight.w500,
                                          ),
                                        ),
                                        SizedBox(height: 5),
                                        Text(
                                          loadhub.load_address,
                                          style: TextStyle(
                                            color: Colors.grey,
                                            fontSize: 14.sp,
                                          ),
                                        ),
                                      ],
                                    ),
                                    Obx(() => Radio<int>(
                                          value: index,
                                          groupValue:
                                              controller.selectedLoadHub.value,
                                          activeColor: AppColors.regcolor,
                                          onChanged: (int? value) {
                                            if (value != null) {
                                              controller.selectedLoadHub.value =
                                                  value;
                                            }
                                          },
                                        )),
                                  ],
                                ),
                              );
                            },
                          ))),
                SizedBox(height: 15),
                Padding(
                  padding: EdgeInsets.symmetric(horizontal: 16.w),
                  child: GestureDetector(
                    onTap: () {
                      if (controller.selectedLoadHub.value != null) {
                        final selectedIndex = controller.selectedLoadHub.value!;
                        final selectedStationId =
                            controller.LoadHub[selectedIndex].station_id;
                        final selectedLoadHubName =
                            controller.LoadHub[selectedIndex].load_name;

                        controller.station_id.value =
                            controller.LoadHub[selectedIndex].station_id;

                        print(
                            "Selected Load Station ID: ${controller.station_id.value}");
                        Get.back();
                        _qrcode(context, selectedLoadHubName);
                      } else {
                        ShowDialog(
                          title: "Opps!",
                          text: "Please select a station",
                        );
                      }
                    },
                    child: Container(
                      height: 45.h,
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: AppColors.regcolor,
                        borderRadius: BorderRadius.circular(15),
                      ),
                      child: Center(
                        child: Text(
                          "Continue",
                          style: TextStyle(
                            color: Colors.white,
                            fontSize: 22.sp,
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ),
                    ),
                  ),
                )
              ],
            ),
          );
        },
      ),
    );
  }

  void _qrcode(context, String load_name) {
    Get.bottomSheet(
      Container(
        height: 500,
        padding: EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(10)),
        ),
        child: Column(
          children: [
            Text(
              load_name,
              style: TextStyle(
                color: Colors.black,
                fontSize: 22.sp,
                fontWeight: FontWeight.w500,
              ),
            ),
            SizedBox(height: 15.h),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 15.w),
              child: Container(
                height: 250.h,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(15.r),
                  border: Border.all(
                    color: Colors.grey.withOpacity(0.5),
                    width: 1,
                  ),
                ),
                child: Center(
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(15.r),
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
            SizedBox(height: 25.h),
            Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.w),
                child: GestureDetector(
                  onTap: () {
                    Get.back();
                    _topup(context);
                  },
                  child: Container(
                    height: 45.h,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: AppColors.regcolor,
                      borderRadius: BorderRadius.circular(15),
                    ),
                    child: Center(
                      child: Text(
                        "Continue",
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 22.sp,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ),
                ))
          ],
        ),
      ),
    );
  }

  void _topup(context) {
    Get.bottomSheet(
      Container(
        height: 400,
        padding: EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.vertical(top: Radius.circular(10)),
        ),
        child: Column(
          children: [
            SizedBox(height: 10),
            Text(
              "Enter Amount",
              style: TextStyle(
                color: Colors.black,
                fontSize: 22.sp,
                fontWeight: FontWeight.w500,
              ),
            ),
            SizedBox(height: 30.h),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 16.w),
              child: Container(
                  height: 45.h,
                  width: double.infinity,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      IconButton(
                        icon: Icon(Icons.add, size: 40.sp),
                        onPressed: () => controller.increaseQuantity(),
                      ),
                      Obx(() => SizedBox(
                            width: 150.w,
                            child: TextField(
                              textAlign: TextAlign.center,
                              controller: TextEditingController(
                                  text: controller.topupamount.value)
                                ..selection = TextSelection.fromPosition(
                                  TextPosition(
                                      offset:
                                          controller.topupamount.value.length),
                                ),
                              style: TextStyle(
                                  fontSize: 50.sp,
                                  fontWeight: FontWeight.w500,
                                  color: Colors.black),
                              keyboardType: TextInputType.number,
                              onChanged: (value) => controller.topupamount
                                  .value = value.isEmpty ? '0' : value,
                              decoration: InputDecoration(
                                border: InputBorder.none,
                                contentPadding: EdgeInsets.zero,
                                hintText: '0',
                                hintStyle: TextStyle(
                                    color: Colors.grey, fontSize: 50.sp),
                              ),
                            ),
                          )),
                      IconButton(
                        icon: Icon(Icons.remove, size: 40.sp),
                        onPressed: () => controller.decreaseQuantity(),
                      ),
                    ],
                  )),
            ),
            SizedBox(height: 30.h),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 0.0),
              child: Obx(
                () => controller.selectedFileName.isNotEmpty
                    ? Container(
                        width: MediaQuery.of(context).size.width,
                        height: 80,
                        decoration: BoxDecoration(
                          color: Color(0xFFEFF1F6),
                          borderRadius: BorderRadius.circular(5),
                          border: Border.all(
                            color: Colors.grey.withOpacity(0.1),
                            width: 1.0,
                          ),
                        ),
                        child: Padding(
                          padding: const EdgeInsets.all(10.0),
                          child: DottedBorder(
                            color: AppColors.regcolor,
                            dashPattern: [6, 3],
                            strokeWidth: 1.0,
                            borderType: BorderType.RRect,
                            radius: Radius.circular(5),
                            child: Container(
                              width: MediaQuery.of(context).size.width,
                              height: 80,
                              decoration: BoxDecoration(
                                color: Color(0xFFEFF1F6),
                              ),
                              child: Row(
                                children: [
                                  Container(
                                    width: 64,
                                    height: 80,
                                    child: Icon(Icons.file_upload_outlined),
                                  ),
                                  // Expanded(
                                  //   child: Padding(
                                  //     padding: EdgeInsets.only(top: 10),
                                  //     child: Text(
                                  //       controller.selectedFileName.value!,
                                  //       style: TextStyles.Text1,
                                  //       overflow: TextOverflow.ellipsis,
                                  //     ),
                                  //   ),
                                  // ),
                                  Expanded(
                                    child: Text(
                                      controller.selectedFileName.value!,
                                      //style: TextStyles.Text1,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                  ),

                                  Container(
                                    width: 70,
                                    height: 80,
                                    child: GestureDetector(
                                      onTap: controller.removeSelectedFile,
                                      child: Icon(
                                        Icons.close,
                                        color: Colors.red,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),
                      )
                    : GestureDetector(
                        onTap: controller.openFileExplorer,
                        child: Container(
                          width: MediaQuery.of(context).size.width,
                          height: 80,
                          decoration: BoxDecoration(
                            color: Color(0xFFEFF1F6),
                            borderRadius: BorderRadius.circular(5),
                            border: Border.all(
                              color: Colors.grey.withOpacity(0.1),
                              width: 1.0,
                            ),
                          ),
                          child: Padding(
                            padding: const EdgeInsets.all(10.0),
                            child: DottedBorder(
                              color: AppColors.regcolor,
                              dashPattern: [6, 3],
                              strokeWidth: 1.0,
                              borderType: BorderType.RRect,
                              radius: Radius.circular(5),
                              child: Row(
                                children: [
                                  SizedBox(width: 20),
                                  Icon(Icons.file_upload_outlined),
                                  SizedBox(width: 20),
                                  Center(
                                    child: Text(
                                      'Upload Screenshot',
                                      //style: TextStyles.Text1,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),
                      ),
              ),
            ),
            SizedBox(height: 40),
            Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.w),
                child: GestureDetector(
                  onTap: () {
                    if (controller.topupamount.value.isEmpty ||
                        controller.fileAttachment.value.isEmpty) {
                      ShowDialog(
                        title: "Opps",
                        text:
                            "Please enter a top-up amount and attach a file before proceeding.",
                      );
                    } else {
                      controller.topup();
                    }
                  },
                  child: Container(
                    height: 45.h,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: AppColors.regcolor,
                      borderRadius: BorderRadius.circular(15),
                    ),
                    child: Center(
                      child: Text(
                        "Pay",
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 22.sp,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ),
                ))
          ],
        ),
      ),
    );
  }
}
