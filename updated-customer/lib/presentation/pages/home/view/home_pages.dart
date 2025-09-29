import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:badges/badges.dart' as badges;
import 'package:shimmer/shimmer.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/presentation/pages/home/controller/home_controller.dart';

class HomePages extends GetView<HomeController> with Helper {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: FutureBuilder<String>(
          future: getfullname(),
          builder: (context, snapshot) {
            return Text(
              snapshot.data ?? 'User',
              style: TextStyle(
                fontSize: 20.sp,
                fontWeight: FontWeight.w600,
                color: Colors.white,
              ),
            );
          },
        ),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(
              Icons.shopping_cart_outlined,
              color: Colors.white,
              size: 24.sp,
            ),
            onPressed: () {
              Get.toNamed('/cart');
              //controller.restaurant();
            },
          ),
          SizedBox(width: 16.w),
        ],
      ),
      backgroundColor: AppColors.regcolor,
      body: Column(
        children: [
          // Enhanced Search Section
          Container(
            color: AppColors.regcolor,
            padding: EdgeInsets.fromLTRB(20.w, 10.h, 20.w, 20.h),
            child: GestureDetector(
              onTap: () {
                Get.offNamed('/search');
              },
              child: Container(
                height: 60.h,
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(20.r),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.15),
                      blurRadius: 20,
                      offset: Offset(0, 8),
                      spreadRadius: 2,
                    ),
                    BoxShadow(
                      color: Colors.white.withOpacity(0.1),
                      blurRadius: 1,
                      offset: Offset(0, 1),
                    ),
                  ],
                  border: Border.all(
                    color: Colors.white.withOpacity(0.2),
                    width: 1,
                  ),
                ),
                child: Row(
                  children: [
                    Container(
                      padding: EdgeInsets.all(12.w),
                      decoration: BoxDecoration(
                        color: AppColors.regcolor.withOpacity(0.1),
                        borderRadius: BorderRadius.only(
                          topLeft: Radius.circular(20.r),
                          bottomLeft: Radius.circular(20.r),
                        ),
                        border: Border.all(
                          color: AppColors.regcolor.withOpacity(0.2),
                          width: 1,
                        ),
                      ),
                      child: Icon(
                        Icons.search_rounded,
                        size: 22.sp,
                        color: AppColors.regcolor,
                      ),
                    ),
                    Expanded(
                      child: Padding(
                        padding: EdgeInsets.symmetric(horizontal: 16.w),
                        child: Text(
                          'Search for restaurants, shops...',
                          style: TextStyle(
                            fontSize: 16.sp,
                            color: Colors.grey.shade700,
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                      ),
                    ),
                    Container(
                      padding: EdgeInsets.all(12.w),
                      decoration: BoxDecoration(
                        color: AppColors.regcolor.withOpacity(0.1),
                        borderRadius: BorderRadius.only(
                          topRight: Radius.circular(20.r),
                          bottomRight: Radius.circular(20.r),
                        ),
                        border: Border.all(
                          color: AppColors.regcolor.withOpacity(0.2),
                          width: 1,
                        ),
                      ),
                      child: Icon(
                        Icons.tune_rounded,
                        size: 20.sp,
                        color: AppColors.regcolor,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
          // Modern Categories Section
          Container(
            padding: EdgeInsets.fromLTRB(0, 0, 0, 24.h),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.only(
                topLeft: Radius.circular(32.r),
                topRight: Radius.circular(32.r),
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.08),
                  blurRadius: 20,
                  offset: Offset(0, -4),
                ),
              ],
            ),
            child: Column(
              children: [
                SizedBox(height: 24.h),
                Container(
                  width: 40.w,
                  height: 4.h,
                  decoration: BoxDecoration(
                    color: Colors.grey.shade300,
                    borderRadius: BorderRadius.circular(2.r),
                  ),
                ),
                SizedBox(height: 24.h),
                Padding(
                  padding: EdgeInsets.symmetric(horizontal: 24.w),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      categoryItem('assets/pabili.png', 'PaBili', '/pabili'),
                      categoryItem('assets/padala.png', 'Padala'),
                      categoryItem('assets/angkas.png', 'Angkas'),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: Container(
              color: Colors.white,
              child: SingleChildScrollView(
                physics: BouncingScrollPhysics(),
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: 20.w),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      SizedBox(height: 8.h),
                      
                      // Fast Food Section
                      _buildSectionHeader(
                        'Fast Food',
                        Icons.fastfood_rounded,
                        () => Get.offNamed('/allmerchant', arguments: 'Fast Food'),
                      ),
                      SizedBox(height: 16.h),
                      Obx(() => controller.FastFood.isEmpty 
                        ? _buildLoadingSection() 
                        : horizontalListView(controller.FastFood)),
                      SizedBox(height: 32.h),
                      
                      // Shop Section
                      _buildSectionHeader(
                        'Shop',
                        Icons.store_rounded,
                        () => Get.offNamed('/allmerchant', arguments: 'Convinience Store'),
                      ),
                      SizedBox(height: 16.h),
                      Obx(() => controller.ConvinienceStore.isEmpty 
                        ? _buildLoadingSection() 
                        : horizontalListView(controller.ConvinienceStore)),
                      SizedBox(height: 32.h),
                      
                      // Restaurant Section
                      _buildSectionHeader(
                        'Restaurant',
                        Icons.restaurant_rounded,
                        () => Get.offNamed('/allmerchant', arguments: 'Restaurant'),
                      ),
                      SizedBox(height: 16.h),
                      Obx(() => controller.Restaurant.isEmpty 
                        ? _buildLoadingSection() 
                        : horizontalListView(controller.Restaurant)),
                      SizedBox(height: 32.h),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
      floatingActionButton: Obx(() {
        return controller.deliveryItemCount > 0
            ? badges.Badge(
                position: badges.BadgePosition.topStart(),
                badgeContent: Text(
                  controller.deliveryItemCount.toString(),
                  style: TextStyle(color: Colors.white, fontSize: 16.sp),
                ),
                child: FloatingActionButton(
                  onPressed: () {
                    Get.toNamed('/orderlist');
                  },
                  backgroundColor: AppColors.regcolor,
                  child: Icon(Icons.delivery_dining, color: Colors.white, size: 30,),
                ),
              )
            : SizedBox();
      }),
    );
  }

  Widget _buildSectionHeader(String title, IconData icon, VoidCallback onTap) {
    return Row(
      children: [
        Container(
          padding: EdgeInsets.all(8.w),
          decoration: BoxDecoration(
            color: AppColors.regcolor.withOpacity(0.1),
            borderRadius: BorderRadius.circular(12.r),
          ),
          child: Icon(
            icon,
            color: AppColors.regcolor,
            size: 20.sp,
          ),
        ),
        SizedBox(width: 12.w),
        Expanded(
          child: Text(
            title,
            style: TextStyle(
              color: Colors.black87,
              fontSize: 22.sp,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        Container(
          decoration: BoxDecoration(
            color: Colors.grey.shade100,
            borderRadius: BorderRadius.circular(12.r),
          ),
          child: IconButton(
            icon: Icon(
              Icons.arrow_forward_rounded,
              color: Colors.grey.shade600,
              size: 20.sp,
            ),
            onPressed: onTap,
          ),
        ),
      ],
    );
  }

  Widget categoryItem(String image, String label, [String? route]) {
    return GestureDetector(
      onTap: () {
        if (route != null) {
          Get.toNamed(route);
        }
      },
      child: Container(
        padding: EdgeInsets.symmetric(vertical: 8.h),
        child: Column(
          children: [
            Container(
              width: 68.w,
              height: 68.h,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    AppColors.regcolor,
                    AppColors.regcolor.withOpacity(0.85),
                  ],
                ),
                boxShadow: [
                  BoxShadow(
                    color: AppColors.regcolor.withOpacity(0.25),
                    blurRadius: 12,
                    offset: Offset(0, 6),
                  ),
                ],
              ),
              child: Center(
                child: Image.asset(
                  image,
                  width: 32.w,
                  height: 32.h,
                  color: Colors.white,
                ),
              ),
            ),
            SizedBox(height: 8.h),
            Text(
              label,
              style: TextStyle(
                color: Colors.black87,
                fontSize: 13.sp,
                fontWeight: FontWeight.w600,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }

  Widget horizontalListView(List<dynamic> merchants) {
    return Container(
      constraints: BoxConstraints(
        minHeight: 200.h,
        maxHeight: 240.h,
      ),
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        physics: BouncingScrollPhysics(),
        clipBehavior: Clip.none,
        itemCount: merchants.length,
        itemBuilder: (context, index) {
          final merchant = merchants[index];
          var logoBytes = safeBase64Decode(merchant.logo);

          return GestureDetector(
            onTap: () {
              print('${merchant.business_name} tapped');
              print('Merchant ID: ${merchant.merchant_id}');
              Get.offNamed('/merchant',
                  arguments: {'merchant_id': merchant.merchant_id});
            },
            child: Container(
              width: 170.w,
              margin: EdgeInsets.only(
                right: 16.w,
                left: index == 0 ? 0 : 0,
              ),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16.r),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.08),
                    blurRadius: 16,
                    offset: Offset(0, 4),
                  ),
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Image Section with Skeleton Loading
                  ClipRRect(
                    borderRadius: BorderRadius.only(
                      topLeft: Radius.circular(16.r),
                      topRight: Radius.circular(16.r),
                    ),
                    child: Container(
                      height: 110.h,
                      width: double.infinity,
                      child: logoBytes != null && logoBytes.isNotEmpty
                          ? Image.memory(
                              logoBytes,
                              fit: BoxFit.cover,
                              frameBuilder: (context, child, frame, wasSynchronouslyLoaded) {
                                if (wasSynchronouslyLoaded) return child;
                                return AnimatedOpacity(
                                  opacity: frame == null ? 0 : 1,
                                  duration: Duration(milliseconds: 300),
                                  curve: Curves.easeInOut,
                                  child: child,
                                );
                              },
                              errorBuilder: (context, error, stackTrace) {
                                return _buildImagePlaceholder();
                              },
                            )
                          : _buildImageSkeleton(),
                    ),
                  ),

                  // Content Section
                  Expanded(
                    child: Padding(
                      padding: EdgeInsets.all(8.w),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            merchant.business_name,
                            style: TextStyle(
                              color: Colors.black87,
                              fontSize: 15.sp,
                              fontWeight: FontWeight.w600,
                            ),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                          SizedBox(height: 4.h),
                          
                          // Rating Row
                          Row(
                            children: [
                              Container(
                                padding: EdgeInsets.symmetric(
                                  horizontal: 6.w,
                                  vertical: 2.h,
                                ),
                                decoration: BoxDecoration(
                                  color: Colors.orange.withOpacity(0.1),
                                  borderRadius: BorderRadius.circular(4.r),
                                ),
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Icon(
                                      Icons.star_rounded,
                                      color: Colors.orange,
                                      size: 14.sp,
                                    ),
                                    SizedBox(width: 2.w),
                                    Text(
                                      '4.5',
                                      style: TextStyle(
                                        color: Colors.orange.shade700,
                                        fontSize: 12.sp,
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          SizedBox(height: 4.h),
                          
                          // Delivery Time Row
                          Row(
                            children: [
                              Icon(
                                Icons.access_time_rounded,
                                color: Colors.grey.shade500,
                                size: 14.sp,
                              ),
                              SizedBox(width: 4.w),
                              Text(
                                '30-45 mins',
                                style: TextStyle(
                                  color: Colors.grey.shade600,
                                  fontSize: 12.sp,
                                  fontWeight: FontWeight.w400,
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }

  // Helper method to build image skeleton loading
  Widget _buildImageSkeleton() {
    return Shimmer.fromColors(
      baseColor: Colors.grey[300]!,
      highlightColor: Colors.grey[100]!,
      child: Container(
        height: 110.h,
        width: double.infinity,
        decoration: BoxDecoration(
          color: Colors.grey[300],
          borderRadius: BorderRadius.only(
            topLeft: Radius.circular(16.r),
            topRight: Radius.circular(16.r),
          ),
        ),
      ),
    );
  }

  // Helper method to build image placeholder
  Widget _buildImagePlaceholder() {
    return Container(
      height: 110.h,
      width: double.infinity,
      decoration: BoxDecoration(
        color: Colors.grey.shade200,
        borderRadius: BorderRadius.only(
          topLeft: Radius.circular(16.r),
          topRight: Radius.circular(16.r),
        ),
      ),
      child: Icon(
        Icons.restaurant,
        color: Colors.grey.shade400,
        size: 40.sp,
      ),
    );
  }

  // Helper method to build loading section
  Widget _buildLoadingSection() {
    return Container(
      constraints: BoxConstraints(
        minHeight: 200.h,
        maxHeight: 240.h,
      ),
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        physics: BouncingScrollPhysics(),
        clipBehavior: Clip.none,
        itemCount: 3, // Show 3 skeleton cards
        itemBuilder: (context, index) {
          return Container(
            width: 170.w,
            margin: EdgeInsets.only(
              right: 16.w,
              left: index == 0 ? 0 : 0,
            ),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16.r),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.08),
                  blurRadius: 16,
                  offset: Offset(0, 4),
                ),
              ],
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Skeleton Image
                ClipRRect(
                  borderRadius: BorderRadius.only(
                    topLeft: Radius.circular(16.r),
                    topRight: Radius.circular(16.r),
                  ),
                  child: _buildImageSkeleton(),
                ),
                // Skeleton Content
                Expanded(
                  child: Padding(
                    padding: EdgeInsets.all(8.w),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Shimmer.fromColors(
                          baseColor: Colors.grey[300]!,
                          highlightColor: Colors.grey[100]!,
                          child: Container(
                            height: 16.h,
                            width: double.infinity,
                            decoration: BoxDecoration(
                              color: Colors.grey[300],
                              borderRadius: BorderRadius.circular(4.r),
                            ),
                          ),
                        ),
                        SizedBox(height: 8.h),
                        Shimmer.fromColors(
                          baseColor: Colors.grey[300]!,
                          highlightColor: Colors.grey[100]!,
                          child: Container(
                            height: 12.h,
                            width: 60.w,
                            decoration: BoxDecoration(
                              color: Colors.grey[300],
                              borderRadius: BorderRadius.circular(4.r),
                            ),
                          ),
                        ),
                        SizedBox(height: 8.h),
                        Shimmer.fromColors(
                          baseColor: Colors.grey[300]!,
                          highlightColor: Colors.grey[100]!,
                          child: Container(
                            height: 12.h,
                            width: 80.w,
                            decoration: BoxDecoration(
                              color: Colors.grey[300],
                              borderRadius: BorderRadius.circular(4.r),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
