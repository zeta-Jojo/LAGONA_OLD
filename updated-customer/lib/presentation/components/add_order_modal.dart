import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/data/model/merchant_model.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_controller.dart';

// Safe base64 decode function for this component
Uint8List? _safeBase64Decode(String? base64String) {
  try {
    if (base64String == null || base64String.isEmpty) {
      return null;
    }
    
    // Remove any whitespace and make it non-nullable
    String cleanedString = base64String.trim();
    
    // Check if it's a valid base64 string (basic validation)
    if (!RegExp(r'^[A-Za-z0-9+/]*={0,2}$').hasMatch(cleanedString)) {
      print('Invalid base64 characters detected');
      return null;
    }
    
    // Add padding if needed
    while (cleanedString.length % 4 != 0) {
      cleanedString += '=';
    }
    
    // Check minimum length for valid image data
    if (cleanedString.length < 100) {
      print('Base64 string too short to be valid image data');
      return null;
    }
    
    Uint8List decoded = base64Decode(cleanedString);
    
    // Basic image format validation - check for common image headers
    if (decoded.length < 10) {
      print('Decoded data too short to be valid image');
      return null;
    }
    
    // Check for common image file signatures
    bool isValidImage = false;
    
    // JPEG: FF D8 FF
    if (decoded.length >= 3 && decoded[0] == 0xFF && decoded[1] == 0xD8 && decoded[2] == 0xFF) {
      isValidImage = true;
    }
    // PNG: 89 50 4E 47 0D 0A 1A 0A
    else if (decoded.length >= 8 && 
             decoded[0] == 0x89 && decoded[1] == 0x50 && decoded[2] == 0x4E && decoded[3] == 0x47 &&
             decoded[4] == 0x0D && decoded[5] == 0x0A && decoded[6] == 0x1A && decoded[7] == 0x0A) {
      isValidImage = true;
    }
    // GIF: 47 49 46 38
    else if (decoded.length >= 4 && 
             decoded[0] == 0x47 && decoded[1] == 0x49 && decoded[2] == 0x46 && decoded[3] == 0x38) {
      isValidImage = true;
    }
    // WebP: 52 49 46 46 ... 57 45 42 50
    else if (decoded.length >= 12 && 
             decoded[0] == 0x52 && decoded[1] == 0x49 && decoded[2] == 0x46 && decoded[3] == 0x46 &&
             decoded[8] == 0x57 && decoded[9] == 0x45 && decoded[10] == 0x42 && decoded[11] == 0x50) {
      isValidImage = true;
    }
    
    if (!isValidImage) {
      print('Decoded data does not contain valid image file headers');
      return null;
    }
    
    return decoded;
  } catch (e) {
    print('Error decoding base64: $e');
    return null;
  }
}

void showAddOrder(BuildContext context, ItemDetailsModel item) {
  final MerchantController merchantController = Get.find<MerchantController>();
  int quantity = 1;

  showModalBottomSheet(
    context: context,
    isScrollControlled: true,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(
        top: Radius.circular(20.r),
      ),
    ),
    builder: (BuildContext context) {
      return StatefulBuilder(
        builder: (BuildContext context, StateSetter setState) {
          return Material(
            elevation: 5,
            borderRadius: BorderRadius.vertical(
              top: Radius.circular(20.r),
            ),
            child: Container(
              padding: EdgeInsets.only(
                left: 16.w,
                right: 16.w,
                top: 16.h,
                bottom: 16.h + MediaQuery.of(context).padding.bottom,
              ),
              constraints: BoxConstraints(
                maxHeight: MediaQuery.of(context).size.height * 0.8,
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 100.w,
                    height: 5.h,
                    decoration: BoxDecoration(
                      color: Colors.black12,
                      borderRadius: BorderRadius.circular(10.r),
                    ),
                  ),
                  SizedBox(height: 10.h),
                  Flexible(
                    flex: 6,
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(8.r),
                      child: item.item_image.isNotEmpty &&
                              _safeBase64Decode(item.item_image) != null
                          ? Image.memory(
                              _safeBase64Decode(item.item_image)!,
                              height: 220.h,
                              width: double.infinity,
                              fit: BoxFit.fill,
                              errorBuilder: (context, error, stackTrace) {
                                return Image.asset(
                                  'assets/neomatrix.png',
                                  height: 220.h,
                                  width: double.infinity,
                                  fit: BoxFit.fill,
                                );
                              },
                            )
                          : Image.asset(
                              'assets/neomatrix.png',
                              height: 220.h,
                              width: double.infinity,
                              fit: BoxFit.fill,
                            ),
                    ),
                  ),
                  SizedBox(height: 8.h),
                  Flexible(
                    flex: 2,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        SizedBox(height: 8.h),
                        Text(
                          item.item_name,
                          style: TextStyle(
                            fontSize: 22.sp,
                            fontWeight: FontWeight.w600,
                            color: Colors.black87,
                          ),
                        ),
                        SizedBox(height: 8.h),
                        Text(
                          '₱ ${item.item_price}.00',
                          style: TextStyle(
                            fontSize: 18.sp,
                            fontWeight: FontWeight.w500,
                            color: AppColors.regcolor,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Divider(color: Colors.grey.shade300, thickness: 1, height: 24.h),
                  SizedBox(height: 16.h),
                  Column(
                    children: [
                      // Quantity Controls Row
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                                                     Container(
                             decoration: BoxDecoration(
                               color: Colors.white,
                               borderRadius: BorderRadius.circular(12.r),
                               border: Border.all(color: Colors.grey.shade300, width: 1.5),
                               boxShadow: [
                                 BoxShadow(
                                   color: Colors.black.withOpacity(0.1),
                                   blurRadius: 4,
                                   offset: Offset(0, 2),
                                 ),
                               ],
                             ),
                             child: Row(
                               mainAxisSize: MainAxisSize.min,
                               children: [
                                 // Minus Button
                                 Container(
                                   width: 48.w,
                                   height: 48.h,
                                   decoration: BoxDecoration(
                                     color: quantity > 1 ? Colors.grey.shade100 : Colors.grey.shade200,
                                     borderRadius: BorderRadius.only(
                                       topLeft: Radius.circular(12.r),
                                       bottomLeft: Radius.circular(12.r),
                                     ),
                                   ),
                                   child: IconButton(
                                     icon: Icon(
                                       Icons.remove,
                                       size: 20.sp,
                                       color: quantity > 1 ? Colors.grey.shade700 : Colors.grey.shade400,
                                     ),
                                     onPressed: () {
                                       setState(() {
                                         if (quantity > 1) quantity--;
                                       });
                                     },
                                   ),
                                 ),
                                 // Quantity Display
                                 Container(
                                   width: 60.w,
                                   height: 48.h,
                                   decoration: BoxDecoration(
                                     color: Colors.white,
                                     border: Border.symmetric(
                                       horizontal: BorderSide(color: Colors.grey.shade300, width: 0.5),
                                     ),
                                   ),
                                   child: Center(
                                     child: Text(
                                       '$quantity',
                                       style: TextStyle(
                                         fontSize: 18.sp,
                                         fontWeight: FontWeight.w600,
                                         color: Colors.black87,
                                       ),
                                     ),
                                   ),
                                 ),
                                 // Plus Button
                                 Container(
                                   width: 48.w,
                                   height: 48.h,
                                   decoration: BoxDecoration(
                                     color: AppColors.regcolor,
                                     borderRadius: BorderRadius.only(
                                       topRight: Radius.circular(12.r),
                                       bottomRight: Radius.circular(12.r),
                                     ),
                                   ),
                                   child: IconButton(
                                     icon: Icon(
                                       Icons.add,
                                       size: 20.sp,
                                       color: Colors.white,
                                     ),
                                     onPressed: () {
                                       setState(() {
                                         quantity++;
                                       });
                                     },
                                   ),
                                 ),
                               ],
                             ),
                           ),
                        ],
                      ),
                      SizedBox(height: 20.h),
                      // Add to Cart Button
                      Container(
                        width: double.infinity,
                        height: 50.h,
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
                        child: InkWell(
                          onTap: () {
                            print(item.merchant_id);
                            print(quantity);
                            merchantController.addToCart(item.item_name, item.merchant_id, item.item_id, quantity, item.item_price, item.item_image);
                            Get.back();
                          },
                          child: Center(
                            child: Text(
                              'Add to Cart',
                              style: TextStyle(
                                color: Colors.white,
                                fontSize: 18.sp,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      );
    },
  );
}
