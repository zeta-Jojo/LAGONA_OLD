import 'package:shimmer/shimmer.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/presentation/components/add_order_modal.dart';
import 'package:lagona_customer_app/presentation/pages/merchant/controller/merchant_controller.dart';
import 'dart:typed_data'; // Added for Uint8List

class MerchantPages extends GetView<MerchantController> with Helper {
  const MerchantPages({super.key});

  @override
  Widget build(BuildContext context) {
    // Create scroll controller for smooth scrolling to categories
    final ScrollController scrollController = ScrollController();
    
    // Debug: Print available categories
    print('Available categories: ${controller.categories.map((c) => '${c.categoryName} (${c.categoryId})').toList()}');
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
              Get.toNamed('/cart');
              controller.printOrder();
            },
          ),
        ],
      ),
      backgroundColor: AppColors.white,
      body: Obx(
        () => controller.isImagesLoading.value
            ? _buildLoadingState()
            : SingleChildScrollView(
                controller: scrollController,
                child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: EdgeInsets.all(16.w),
                child: Column(
                  children: [
                    Container(
                      height: 180.h,
                      width: double.infinity,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(12.r),
                        color: Colors.grey[100],
                        boxShadow: [
                          BoxShadow(
                            color: Colors.black.withOpacity(0.1),
                            blurRadius: 8,
                            offset: Offset(0, 2),
                          ),
                        ],
                      ),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(12.r),
                        child: controller.merchant_logo.value.isEmpty
                            ? Shimmer.fromColors(
                                baseColor: Colors.grey[300]!,
                                highlightColor: Colors.grey[100]!,
                                child: Container(
                                  height: 180.h,
                                  width: double.infinity,
                                  color: Colors.grey[300],
                                ),
                              )
                            : controller.getCachedMerchantLogo() != null
                                ? Container(
                                    height: 180.h,
                                    width: double.infinity,
                                    child: Image.memory(
                                      controller.getCachedMerchantLogo()!,
                                      fit: BoxFit.contain,
                                      errorBuilder: (context, error, stackTrace) {
                                        return Container(
                                          color: Colors.grey[200],
                                          child: Icon(
                                            Icons.image_not_supported,
                                            color: Colors.grey[600],
                                            size: 50,
                                          ),
                                        );
                                      },
                                    ),
                                  )
                                : Container(
                                    height: 180.h,
                                    width: double.infinity,
                                    color: Colors.grey[200],
                                    child: Column(
                                      mainAxisAlignment: MainAxisAlignment.center,
                                      children: [
                                        Icon(
                                          Icons.restaurant,
                                          color: Colors.grey[600],
                                          size: 50,
                                        ),
                                        SizedBox(height: 8.h),
                                        Text(
                                          'No Logo Available',
                                          style: TextStyle(
                                            color: Colors.grey[600],
                                            fontSize: 12.sp,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                      ),
                    ),

                    SizedBox(height: 20.h),
                    // Merchant Name
                    Text(
                      controller.merchant_name.value,
                      style: TextStyle(
                        fontSize: 28.sp,
                        fontWeight: FontWeight.w700,
                        color: Colors.black87,
                        letterSpacing: 0.5,
                      ),
                      textAlign: TextAlign.center,
                    ),
                    SizedBox(height: 16.h),
                    
                    // Rating and Delivery Info Row
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        // Rating Chip
                        Container(
                          padding: EdgeInsets.symmetric(
                            horizontal: 12.w,
                            vertical: 6.h,
                          ),
                          decoration: BoxDecoration(
                            color: Colors.orange.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(20.r),
                            border: Border.all(
                              color: Colors.orange.withOpacity(0.3),
                              width: 1,
                            ),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(
                                Icons.star_rounded,
                                color: Colors.orange,
                                size: 18.sp,
                              ),
                              SizedBox(width: 4.w),
                              Text(
                                '4.5',
                                style: TextStyle(
                                  fontSize: 14.sp,
                                  fontWeight: FontWeight.w600,
                                  color: Colors.orange.shade700,
                                ),
                              ),
                            ],
                          ),
                        ),
                        
                        SizedBox(width: 16.w),
                        
                        // Delivery Time Chip
                        Container(
                          padding: EdgeInsets.symmetric(
                            horizontal: 12.w,
                            vertical: 6.h,
                          ),
                          decoration: BoxDecoration(
                            color: AppColors.regcolor.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(20.r),
                            border: Border.all(
                              color: AppColors.regcolor.withOpacity(0.3),
                              width: 1,
                            ),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(
                                Icons.access_time_rounded,
                                color: AppColors.regcolor,
                                size: 18.sp,
                              ),
                              SizedBox(width: 4.w),
                              Text(
                                '30-40 mins',
                                style: TextStyle(
                                  fontSize: 14.sp,
                                  fontWeight: FontWeight.w600,
                                  color: AppColors.regcolor,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    
                    SizedBox(height: 16.h),
                    
                    // Description
                    Container(
                      padding: EdgeInsets.symmetric(
                        horizontal: 16.w,
                        vertical: 12.h,
                      ),
                      decoration: BoxDecoration(
                        color: Colors.grey.shade50,
                        borderRadius: BorderRadius.circular(12.r),
                        border: Border.all(
                          color: Colors.grey.shade200,
                          width: 1,
                        ),
                      ),
                      child: Text(
                        'Best food in town! Try our delicious menu.',
                        style: TextStyle(
                          fontSize: 16.sp,
                          color: Colors.grey.shade700,
                          height: 1.4,
                          fontWeight: FontWeight.w400,
                        ),
                        textAlign: TextAlign.center,
                      ),
                    ),
                  ],
                ),
              ),
              
              // Search Bar Section
              Container(
                padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
                child: Container(
                  height: 50.h,
                  decoration: BoxDecoration(
                    color: Colors.grey.shade50,
                    borderRadius: BorderRadius.circular(12.r),
                    border: Border.all(color: Colors.grey.shade200),
                  ),
                  child: Row(
                    children: [
                      SizedBox(width: 16.w),
                      Icon(
                        Icons.search_rounded,
                        color: Colors.grey.shade600,
                        size: 20.sp,
                      ),
                      SizedBox(width: 12.w),
                      Expanded(
                        child: TextField(
                          decoration: InputDecoration(
                            hintText: 'Search for items...',
                            hintStyle: TextStyle(
                              color: Colors.grey.shade500,
                              fontSize: 16.sp,
                            ),
                            border: InputBorder.none,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              
              // Category Navigation and Content with shared keys
              Obx(() {
                // Create shared keys for both navigation and content
                final Map<String, GlobalKey> categoryKeys = {};
                for (var category in controller.categories) {
                  categoryKeys[category.categoryId] = GlobalKey();
                }
                
                return Column(
                  children: [
                    // Category Navigation
                    Container(
                      height: 60.h,
                      child: ListView(
                        scrollDirection: Axis.horizontal,
                        padding: EdgeInsets.symmetric(horizontal: 16.w),
                        children: [
                          _buildCategoryChip('All', controller.selectedCategory.value == 'all', () async {
                            print('All category button pressed');
                            controller.selectedCategory.value = 'all';
                            // Wait for UI to update and then scroll
                            await Future.delayed(Duration(milliseconds: 100));
                            print('Scrolling to top');
                            scrollController.animateTo(
                              0,
                              duration: Duration(milliseconds: 500),
                              curve: Curves.easeInOut,
                            );
                          }),
                          ...controller.categories.map((category) => _buildCategoryChip(
                            category.categoryName,
                            controller.selectedCategory.value == category.categoryId,
                            () async {
                              print('Category button pressed: ${category.categoryName}');
                              controller.selectedCategory.value = category.categoryId;
                              
                              // Wait for UI to update and then scroll in one go
                              await Future.delayed(Duration(milliseconds: 100));
                              
                              final key = categoryKeys[category.categoryId];
                              print('Category key: ${key != null}');
                              
                              if (key != null && key.currentContext != null) {
                                print('Context found, calculating position');
                                try {
                                  final box = key.currentContext!.findRenderObject() as RenderBox;
                                  // Get the position relative to the scrollable container
                                  final RenderBox scrollableBox = context.findRenderObject() as RenderBox;
                                  final Offset localPosition = box.localToGlobal(Offset.zero, ancestor: scrollableBox);
                                  
                                  // Calculate the target scroll offset
                                  // We want the header to be at the top of the scrollable area
                                  final double targetOffset = scrollController.offset + localPosition.dy - 100; // 100 = app bar + padding
                                  
                                  print('Current scroll offset: ${scrollController.offset}');
                                  print('Local position: ${localPosition.dy}');
                                  print('Target scroll offset: $targetOffset');
                                  
                                  scrollController.animateTo(
                                    targetOffset,
                                    duration: Duration(milliseconds: 400),
                                    curve: Curves.easeInOut,
                                  );
                                } catch (e) {
                                  print('Error calculating position: $e');
                                  // Fallback to approximate scrolling
                                  _scrollToCategoryApproximate(category.categoryId, scrollController);
                                }
                              } else {
                                print('Key or context is null, using approximate scrolling');
                                _scrollToCategoryApproximate(category.categoryId, scrollController);
                              }
                            },
                          )).toList(),
                        ],
                      ),
                    ),
                    
                    SizedBox(height: 16.h),
                    
                    // Compact Reviews Section
                    Container(
                      margin: EdgeInsets.symmetric(horizontal: 16.w),
                      padding: EdgeInsets.all(12.w),
                      decoration: BoxDecoration(
                        color: Colors.grey.shade50,
                        borderRadius: BorderRadius.circular(8.r),
                        border: Border.all(color: Colors.grey.shade200),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Row(
                                children: [
                                  Icon(
                                    Icons.star,
                                    color: Colors.orange,
                                    size: 16.sp,
                                  ),
                                  SizedBox(width: 4.w),
                                  Text(
                                    '4.5',
                                    style: TextStyle(
                                      fontSize: 14.sp,
                                      fontWeight: FontWeight.w600,
                                      color: Colors.black87,
                                    ),
                                  ),
                                  SizedBox(width: 4.w),
                                  Text(
                                    '(24 reviews)',
                                    style: TextStyle(
                                      fontSize: 12.sp,
                                      color: Colors.grey.shade600,
                                    ),
                                  ),
                                ],
                              ),
                              TextButton(
                                onPressed: () {},
                                style: TextButton.styleFrom(
                                  padding: EdgeInsets.symmetric(horizontal: 8.w, vertical: 4.h),
                                  minimumSize: Size.zero,
                                ),
                                child: Text(
                                  'See All',
                                  style: TextStyle(
                                    color: AppColors.regcolor,
                                    fontWeight: FontWeight.w500,
                                    fontSize: 12.sp,
                                  ),
                                ),
                              ),
                            ],
                          ),
                          SizedBox(height: 8.h),
                          Row(
                            children: [
                              Expanded(
                                child: Text(
                                  '"Great food and fast delivery!"',
                                  style: TextStyle(
                                    fontSize: 12.sp,
                                    color: Colors.grey.shade700,
                                    fontStyle: FontStyle.italic,
                                  ),
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ),
                              Text(
                                '- John D.',
                                style: TextStyle(
                                  fontSize: 11.sp,
                                  color: Colors.grey.shade600,
                                  fontWeight: FontWeight.w500,
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    
                    SizedBox(height: 20.h),
                    
                    // Modern Section Divider
                    Container(
                      margin: EdgeInsets.symmetric(vertical: 20.h),
                      child: Row(
                        children: [
                          Expanded(
                            child: Container(
                              height: 1,
                              decoration: BoxDecoration(
                                gradient: LinearGradient(
                                  colors: [
                                    Colors.transparent,
                                    Colors.grey.shade300,
                                    Colors.transparent,
                                  ],
                                ),
                              ),
                            ),
                          ),
                          Padding(
                            padding: EdgeInsets.symmetric(horizontal: 16.w),
                            child: Container(
                              padding: EdgeInsets.symmetric(
                                horizontal: 16.w,
                                vertical: 8.h,
                              ),
                              decoration: BoxDecoration(
                                color: AppColors.regcolor.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(20.r),
                                border: Border.all(
                                  color: AppColors.regcolor.withOpacity(0.2),
                                  width: 1,
                                ),
                              ),
                              child: Text(
                                'MENU',
                                style: TextStyle(
                                  fontSize: 12.sp,
                                  fontWeight: FontWeight.w600,
                                  color: AppColors.regcolor,
                                  letterSpacing: 1.5,
                                ),
                              ),
                            ),
                          ),
                          Expanded(
                            child: Container(
                              height: 1,
                              decoration: BoxDecoration(
                                gradient: LinearGradient(
                                  colors: [
                                    Colors.transparent,
                                    Colors.grey.shade300,
                                    Colors.transparent,
                                  ],
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                    
                    // Dynamic categories display with progressive loading
                    _buildDynamicCategories(categoryKeys),
                  ],
                );
              }),
            ],
          ),
        ),
      ),
    );
  }

  // New method to build dynamic categories with progressive loading
  Widget _buildDynamicCategories(Map<String, GlobalKey> categoryKeys) {
    if (controller.categories.isEmpty) {
      return Padding(
        padding: EdgeInsets.all(16.w),
        child: Text(
          'No items available',
          style: TextStyle(
            fontSize: 18.sp,
            color: Colors.grey,
          ),
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: controller.categories.map((category) {
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _buildHeaderProducts(category.categoryName, category.categoryId, categoryKeys),
            _buildProductsWithProgressiveLoading(category.items.cast<dynamic>(), category.categoryId),
            SizedBox(height: 10.h),
          ],
        );
      }).toList(),
    );
  }

  Widget _buildHeaderProducts(String title, String categoryId, Map<String, GlobalKey> categoryKeys) {
    return Padding(
      padding: EdgeInsets.all(16.w),
      child: Container(
        key: categoryKeys[categoryId],
        child: Text(
          title,
          style: TextStyle(fontSize: 20.sp, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }

  // Progressive loading implementation
  Widget _buildProductsWithProgressiveLoading(List<dynamic> products, String categoryId) {
    if (products.isEmpty) {
      return SizedBox();
    }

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
          
          return _buildProductCardWithLazyLoading(context, product, categoryId, index);
        },
      ),
    );
  }

  // Individual product card with lazy loading and skeleton
  Widget _buildProductCardWithLazyLoading(BuildContext context, dynamic product, String categoryId, int index) {
    String productType = _getProductTypeFromCategory(categoryId, product);
    
    return FutureBuilder<Uint8List?>(
      future: _loadProductImageAsync(productType, product.solo_id),
      builder: (BuildContext context, AsyncSnapshot<Uint8List?> snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return _buildProductSkeleton();
        }
        
        if (snapshot.hasError || !snapshot.hasData) {
          return _buildProductCard(context, product, categoryId, null);
        }
        
        return _buildProductCard(context, product, categoryId, snapshot.data);
      },
    );
  }

  // Async image loading
  Future<Uint8List?> _loadProductImageAsync(String productType, String soloId) async {
    try {
      // Add a small delay to prevent overwhelming the UI
      await Future.delayed(Duration(milliseconds: 50));
      return controller.getCachedProductImage(productType, soloId);
    } catch (e) {
      return null;
    }
  }

  // Product skeleton placeholder
  Widget _buildProductSkeleton() {
    return Card(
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
            child: Shimmer.fromColors(
              baseColor: Colors.grey[300]!,
              highlightColor: Colors.grey[100]!,
              child: Container(
                height: 135.h,
                width: double.infinity,
                color: Colors.grey[300],
              ),
            ),
          ),
          Padding(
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
                    height: 14.h,
                    width: 60.w,
                    decoration: BoxDecoration(
                      color: Colors.grey[300],
                      borderRadius: BorderRadius.circular(4.r),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // Actual product card
  Widget _buildProductCard(BuildContext context, dynamic product, String categoryId, Uint8List? imageBytes) {
    return GestureDetector(
      onTap: () async {
        await controller.getitemdetails(product.solo_id);

        if (controller.ItemDetails.isNotEmpty) {
          var selectedItem = controller.ItemDetails[
              controller.selectedIndex.value %
                  controller.ItemDetails.length];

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
              child: imageBytes != null
                  ? Image.memory(
                      imageBytes,
                      height: 135.h,
                      width: double.infinity,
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
                        return Container(
                          height: 135.h,
                          width: double.infinity,
                          color: Colors.grey[200],
                          child: Icon(
                            Icons.image_not_supported,
                            color: Colors.grey[600],
                            size: 50,
                          ),
                        );
                      },
                    )
                  : Container(
                      height: 135.h,
                      width: double.infinity,
                      color: Colors.grey[200],
                      child: Icon(
                        Icons.image_not_supported,
                        color: Colors.grey[600],
                        size: 50,
                      ),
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
  }

  // Helper method to determine product type for image caching
  String _getProductTypeFromCategory(String categoryId, dynamic product) {
    // Check if product exists in specific lists to maintain image cache compatibility
    if (controller.Item.contains(product)) return 'item';
    if (controller.Solo.contains(product)) return 'solo';
    if (controller.Combo.contains(product)) return 'combo';
    if (controller.Extra.contains(product)) return 'extra';
    
    // Default fallback based on category
    switch (categoryId) {
      case '0': return 'item';
      case '1': return 'solo';
      case '2': return 'combo';
      case '3': return 'extra';
      default: return 'item';
    }
  }

  Widget _buildLoadingState() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          CircularProgressIndicator(color: AppColors.regcolor),
          SizedBox(height: 16),
          Text(
            'Loading images...',
            style: TextStyle(
              fontSize: 16.sp,
              color: Colors.grey[600],
            ),
          ),
        ],
      ),
    );
  }

  // Helper method to scroll to category approximate position
  void _scrollToCategoryApproximate(String categoryId, ScrollController scrollController) {
    // Calculate approximate position based on category index
    int categoryIndex = controller.categories.indexWhere((cat) => cat.categoryId == categoryId);
    print('Scrolling to category: $categoryId, index: $categoryIndex');
    if (categoryIndex != -1) {
      // More accurate estimation based on actual layout
      // Header (180) + Search (50) + Reviews (80) + Menu divider (40) + Category headers (index * 200)
      double estimatedPosition = 350.0 + (categoryIndex * 200.0);
      print('Estimated scroll position: $estimatedPosition');
      scrollController.animateTo(
        estimatedPosition,
        duration: Duration(milliseconds: 500),
        curve: Curves.easeInOut,
      );
    } else {
      print('Category not found: $categoryId');
    }
  }

  // Helper method to build category chips
  Widget _buildCategoryChip(String title, bool isSelected, VoidCallback? onTap) {
    return Container(
      margin: EdgeInsets.only(right: 16.w),
      child: GestureDetector(
        onTap: () {
          print('GestureDetector tapped for: $title');
          onTap?.call();
        },
        child: Container(
          height: 40.h,
          padding: EdgeInsets.symmetric(horizontal: 20.w),
          decoration: BoxDecoration(
            color: isSelected ? AppColors.regcolor : Colors.grey.shade100,
            borderRadius: BorderRadius.circular(25.r),
            border: Border.all(
              color: isSelected ? AppColors.regcolor : Colors.grey.shade300,
              width: 1.5,
            ),
            boxShadow: isSelected ? [
              BoxShadow(
                color: AppColors.regcolor.withOpacity(0.3),
                blurRadius: 8,
                offset: Offset(0, 2),
              ),
            ] : null,
          ),
          child: Center(
            child: Text(
              title,
              style: TextStyle(
                fontSize: 15.sp,
                fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
                color: isSelected ? Colors.white : Colors.grey.shade700,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
