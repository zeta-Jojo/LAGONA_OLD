import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/data/model/merchant_model.dart';
import 'package:lagona_customer_app/domain/api_provider/merchant_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';
import 'package:lagona_customer_app/domain/repository/shared_storage.dart';
import 'package:path_provider/path_provider.dart';

class MerchantController extends GetxController with Helper {
  var merchant_id = ''.obs;
  var merchant_name = ''.obs;
  var merchant_logo = ''.obs;
  var selectedIndex = 0.obs;
  var selectedCategory = 'all'.obs;
  var Merchant = <MerchantModel>[].obs;
  
  // Keep old lists for backward compatibility
  var Item = <SoloModel>[].obs;
  var ItemDetails = <ItemDetailsModel>[].obs;
  var Solo = <SoloModel>[].obs;
  var Combo = <SoloModel>[].obs;
  var Extra = <SoloModel>[].obs;
  
  // New category-based organization
  var categories = <CategoryModel>[].obs;
  var allItems = <SoloModel>[].obs; // All items combined
  
  var orderDetails = <Map<String, dynamic>>[].obs;
  
  // Image caching
  final Map<String, Uint8List?> _imageCache = {};
  var isImagesLoading = true.obs;

  @override
  void onInit() {
    super.onInit();
    final arguments = Get.arguments;
    merchant_id.value = arguments['merchant_id'];
    _initializeData();
  }

  // Initialize all data and preload images
  Future<void> _initializeData() async {
    isImagesLoading.value = true;
    
    // Load data first
    await getmerchant();
    await getitem();
    
    // Load all item details for category information
    await _loadAllItemDetails();
    
    await getsolo();
    await getcombo();
    await getextra();
    
    // Group items by categories
    await _organizeItemsByCategories();
    
    // Preload all images
    await _preloadAllImages();
    
    isImagesLoading.value = false;
  }

  // New method to load all item details for category information
  Future<void> _loadAllItemDetails() async {
    // Clear existing item details
    ItemDetails.clear();
    
    // Load details for all items to get category information
    for (var item in Item) {
      try {
        final response = await MerchantApi().getitemdetails(item.solo_id);
        if (response.message == 'success') {
          final jsonData = json.encode(response.result);
          for (var iteminfo in json.decode(jsonData)) {
            ItemDetailsModel itemdetails = ItemDetailsModel(
              iteminfo['item_id'].toString(),
              iteminfo['item_name'].toString(),
              iteminfo['item_image'].toString(),
              iteminfo['size'].toString(),
              iteminfo['category_id'].toString(),
              iteminfo['merchant_id'].toString(),
              iteminfo['description'].toString(),
              iteminfo['item_price'].toString(),
              iteminfo['is_available'].toString(),
              iteminfo['created_at'].toString(),
            );
            ItemDetails.add(itemdetails);
          }
        }
      } catch (e) {
        print('Error loading details for item ${item.solo_id}: $e');
      }
    }
  }

  // Enhanced method to organize items by their actual categories
  Future<void> _organizeItemsByCategories() async {
    print('=== Starting category organization ===');
    
    // Clear existing categories
    categories.clear();
    allItems.clear();
    
    // Combine all items into a single list
    List<SoloModel> combinedItems = [];
    
    print('ItemDetails count: ${ItemDetails.length}');
    print('Item count: ${Item.length}');
    print('Solo count: ${Solo.length}');
    print('Combo count: ${Combo.length}');
    print('Extra count: ${Extra.length}');
    
    // Add items with proper category assignment
    for (var item in Item) {
      String categoryName = 'Items'; // Default category
      String categoryId = '0'; // Default category ID
      
      // Try to get category from item details if available
      if (ItemDetails.isNotEmpty) {
        var itemDetail = ItemDetails.firstWhere(
          (detail) => detail.item_id == item.solo_id,
          orElse: () => ItemDetailsModel('', '', '', '', '0', '', '', '', '', ''),
        );
        if (itemDetail.item_id.isNotEmpty && itemDetail.category_id != '0') {
          categoryId = itemDetail.category_id;
          categoryName = await getCategoryName(categoryId);
          print('Item ${item.solo_name} assigned to category $categoryId ($categoryName)');
        } else {
          print('Item ${item.solo_name} - no category found, using default');
        }
      }
      
      item.categoryId = categoryId;
      item.categoryName = categoryName;
      combinedItems.add(item);
    }
    
    // Add solo meals
    for (var item in Solo) {
      String categoryId = item.categoryId ?? '1';
      String categoryName = await getCategoryName(categoryId);
      item.categoryId = categoryId;
      item.categoryName = categoryName;
      combinedItems.add(item);
      print('Solo ${item.solo_name} assigned to category $categoryId ($categoryName)');
    }
    
    // Add combo meals
    for (var item in Combo) {
      String categoryId = item.categoryId ?? '2';
      String categoryName = await getCategoryName(categoryId);
      item.categoryId = categoryId;
      item.categoryName = categoryName;
      combinedItems.add(item);
      print('Combo ${item.solo_name} assigned to category $categoryId ($categoryName)');
    }
    
    // Add extras
    for (var item in Extra) {
      String categoryId = item.categoryId ?? '3';
      String categoryName = await getCategoryName(categoryId);
      item.categoryId = categoryId;
      item.categoryName = categoryName;
      combinedItems.add(item);
      print('Extra ${item.solo_name} assigned to category $categoryId ($categoryName)');
    }
    
    // Store all items
    allItems.addAll(combinedItems);
    
    // Group items by category
    Map<String, List<SoloModel>> groupedItems = {};
    for (var item in combinedItems) {
      String categoryKey = item.categoryId ?? '0';
      if (!groupedItems.containsKey(categoryKey)) {
        groupedItems[categoryKey] = [];
      }
      groupedItems[categoryKey]!.add(item);
    }
    
    print('Grouped items by categories:');
    for (var entry in groupedItems.entries) {
      print('Category ${entry.key}: ${entry.value.length} items');
    }
    
    // Create CategoryModel objects
    for (var entry in groupedItems.entries) {
      if (entry.value.isNotEmpty) {
        String categoryName = entry.value.first.categoryName ?? 'Unknown Category';
        categories.add(CategoryModel(
          categoryId: entry.key,
          categoryName: categoryName,
          items: entry.value,
        ));
      }
    }
    
    // Sort categories by ID for consistent display
    categories.sort((a, b) => a.categoryId.compareTo(b.categoryId));
    
    print('Final categories count: ${categories.length}');
    for (var category in categories) {
      print('Category: ${category.categoryName} (ID: ${category.categoryId}) - ${category.items.length} items');
    }
    print('=== Category organization complete ===');
  }

  // Get items for a specific category
  List<SoloModel> getItemsForCategory(String categoryId) {
    var category = categories.firstWhere(
      (cat) => cat.categoryId == categoryId,
      orElse: () => CategoryModel(categoryId: '', categoryName: '', items: []),
    );
    return category.items.cast<SoloModel>();
  }

  // Method to fetch actual category names (can be enhanced when API supports it)
  Future<String> getCategoryName(String categoryId) async {
    // For now, return default names based on category ID
    // This can be enhanced to call an API endpoint when available
    Map<String, String> defaultCategoryNames = {
      '0': 'Items',
      '1': 'Solo Meals',
      '2': 'Combo Meals', 
      '3': 'Extras',
      '4': 'Beverages',
      '5': 'Desserts',
      '6': 'Appetizers',
      '7': 'Main Course',
      '8': 'Specials',
    };
    
    return defaultCategoryNames[categoryId] ?? 'Category $categoryId';
  }



  // Method to refresh categories (useful for future API integration)
  Future<void> refreshCategories() async {
    await _organizeItemsByCategories();
  }

  // Helper method to get category statistics
  Map<String, int> getCategoryStats() {
    Map<String, int> stats = {};
    for (var category in categories) {
      stats[category.categoryName] = category.items.length;
    }
    return stats;
  }

  // Preload and cache all images
  Future<void> _preloadAllImages() async {
    List<Future> futures = [];
    
    // Preload merchant logo
    if (merchant_logo.value.isNotEmpty) {
      futures.add(_cacheImage('merchant_logo', merchant_logo.value));
    }
    
    // Preload all item images
    for (var item in Item) {
      if (item.logo.isNotEmpty) {
        futures.add(_cacheImage('item_${item.solo_id}', item.logo));
      }
    }
    
    // Preload all solo meal images
    for (var item in Solo) {
      if (item.logo.isNotEmpty) {
        futures.add(_cacheImage('solo_${item.solo_id}', item.logo));
      }
    }
    
    // Preload all combo meal images
    for (var item in Combo) {
      if (item.logo.isNotEmpty) {
        futures.add(_cacheImage('combo_${item.solo_id}', item.logo));
      }
    }
    
    // Preload all extra images
    for (var item in Extra) {
      if (item.logo.isNotEmpty) {
        futures.add(_cacheImage('extra_${item.solo_id}', item.logo));
      }
    }
    
    // Wait for all images to be cached
    await Future.wait(futures);
  }

  // Cache a single image
  Future<void> _cacheImage(String key, String base64String) async {
    final decoded = safeBase64Decode(base64String);
    _imageCache[key] = decoded;
  }

  // Get cached image
  Uint8List? getCachedImage(String key) {
    return _imageCache[key];
  }

  // Get merchant logo from cache
  Uint8List? getCachedMerchantLogo() {
    return getCachedImage('merchant_logo');
  }

  // Get product image from cache
  Uint8List? getCachedProductImage(String type, String productId) {
    return getCachedImage('${type}_$productId');
  }


void addToCart(
    String name,
    String merchant_id,
    String productId,
    int quantity,
    dynamic price,
    dynamic image) async {
  int parsedProductId = int.tryParse(productId) ?? 0;
  double parsedPrice = double.tryParse(price.toString()) ?? 0.0;

  // Read existing cart data or initialize an empty cart
  Map<String, dynamic> existingData = await SharedStorage.safeReadJson('orderlist.json');
  List<dynamic> orderDetails = existingData["order_details"] ?? [];

  // Check if the existing cart contains items from a different merchant
  if (orderDetails.isNotEmpty) {
    String existingMerchantId = orderDetails.first["merchant_id"];
    if (existingMerchantId != merchant_id) {
      // Show confirmation dialog before clearing the cart
      bool confirmClear = await showClearCartDialog();
      if (!confirmClear) return; // If user cancels, do nothing

      // Clear cart data
      orderDetails.clear();
    }
  }

  int existingIndex =
      orderDetails.indexWhere((element) => element["product_id"] == parsedProductId);

  if (existingIndex != -1) {
    orderDetails[existingIndex]["quantity"] += quantity;
    orderDetails[existingIndex]["total_price"] =
        orderDetails[existingIndex]["quantity"] * parsedPrice;
  } else {
    orderDetails.add({
      "category": "Item",
      "name": name,
      "merchant_id": merchant_id,
      "product_id": parsedProductId,
      "quantity": quantity,
      "total_price": quantity * parsedPrice,
      "image": image
    });
  }

  print("Updated Cart: ${jsonEncode(orderDetails)}");

  // Save updated cart data back to the file
  await SharedStorage.safeWriteJson({"order_details": orderDetails}, 'orderlist.json');
}

Future<bool> showClearCartDialog() async {
  return await Get.dialog(
    AlertDialog(
      title: Text("Clear Cart?"),
      content: Text(
          "You are adding an item from a different merchant. This will clear your existing cart. Do you want to proceed?"),
      actions: [
        TextButton(
          onPressed: () => Get.back(result: false),
          child: Text("Cancel"),
        ),
        TextButton(
          onPressed: () => Get.back(result: true),
          child: Text("Confirm"),
        ),
      ],
    ),
  ) ??
      false; // Default to false if dialog is dismissed
}




void printOrder() async {
  try {
    Map<String, dynamic> orderData = await SharedStorage.safeReadJson('orderlist.json');
    print("Order List JSON: ${jsonEncode(orderData)}");
  } catch (e) {
    print("Error reading orderlist.json: $e");
  }
}



  void placeOrder() {
    double orderTotal = orderDetails.fold(
          0.0,
          (sum, item) => sum + (item["quantity"] * 50.0), 
        ) +
        10.5 + 
        15 + 
        5;

    Map<String, dynamic> orderData = {
      "merchant_id": 1, 
      "customer_id": 1,
      "order_type": "Online Payment",
      "lagona_fee": 10.5,
      "order_total": orderTotal.toDouble(), 
      "address_id": 1, 
      "order_note": "Please deliver between 5-6 PM.",
      "delivery_fee": '',
      "order_fee": 5,
      "order_details": orderDetails
    };

    print("Final Order JSON: ${jsonEncode(orderData)}");

  }

  Future<void> getmerchant() async {
    try {
      final response = await MerchantApi().getmerchant(merchant_id.value);
      if (response.message == 'success') {
        print(response.result);
        final jsonData = json.encode(response.result);
        for (var merchantinfo in json.decode(jsonData)) {
          MerchantModel merchant = MerchantModel(
            merchantinfo['merchant_id'].toString(),
            merchantinfo['merchant_code'].toString(),
            merchantinfo['business_name'].toString(),
            merchantinfo['business_branch'].toString(),
            merchantinfo['logo'].toString(),
          );
          merchant_name.value = merchant.business_name;
          merchant_logo.value = merchant.logo;
        }
      }
    } catch (e) {}
  }

  //ITEM

  Future<void> getitem() async {
    print(merchant_id.value);
    try {
      final response = await MerchantApi().getitem(merchant_id.value);
      print('item: ${response.message}');
      if (response.message == 'success') {
        print('item: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var iteminfo in json.decode(jsonData)) {
          String logo = await getitemlogo(iteminfo['item_id'].toString());
          SoloModel item = SoloModel(
            iteminfo['item_id'].toString(),
            iteminfo['item_name'].toString(),
            iteminfo['description'].toString(),
            iteminfo['item_price'].toString(),
            logo,
          );
          Item.add(item);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getitemlogo(String id) async {
    try {
      final response = await MerchantApi().getitemlogo(id);
      if (response.message == 'success' &&
          response.result is List &&
          response.result.isNotEmpty) {
        var logo = response.result[0]['item_image'];
        if (logo != null && logo is String) {
          print('logoss: $logo');
          return logo;
        }
      }
    } catch (e) {
      print('Errorss: $e');
    }
    return '';
  }

  Future<void> getitemdetails(id) async {
    try {
      final response = await MerchantApi().getitemdetails(id);
      print('item: ${response.message}');
      if (response.message == 'success') {
        print('item: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var iteminfo in json.decode(jsonData)) {
          ItemDetailsModel itemdetails = ItemDetailsModel(
            iteminfo['item_id'].toString(),
            iteminfo['item_name'].toString(),
            iteminfo['item_image'].toString(),
            iteminfo['size'].toString(),
            iteminfo['category_id'].toString(),
            iteminfo['merchant_id'].toString(),
            iteminfo['description'].toString(),
            iteminfo['item_price'].toString(),
            iteminfo['is_available'].toString(),
            iteminfo['created_at'].toString(),
          );
          ItemDetails.add(itemdetails);
          print(itemdetails);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  //SOLO

  Future<void> getsolo() async {
    print('solo');
    try {
      final response = await MerchantApi().getsolo(merchant_id.value);
      print('solo: ${response.message}');
      if (response.message == 'success') {
        print('solo: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var soloinfo in json.decode(jsonData)) {
          String logo = await getsolologo(soloinfo['solo_id'].toString());
          SoloModel solo = SoloModel(
            soloinfo['solo_id'].toString(),
            soloinfo['solo_name'].toString(),
            soloinfo['description'].toString(),
            soloinfo['price'].toString(),
            logo,
          );
          Solo.add(solo);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getsolologo(String id) async {
    try {
      final response = await MerchantApi().getlogo(id);
      if (response.message == 'success' && response.result is List) {
        var logo = response.result[0]['meal_image'];
        print('logo: $logo');
        return logo;
      }
    } catch (e) {
      print('Error: $e');
    }
    return '';
  }

  //COMBO

  Future<void> getcombo() async {
    print('combo');
    try {
      final response = await MerchantApi().getcombo(merchant_id.value);
      print('combo: ${response.message}');
      if (response.message == 'success') {
        print('combo: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var comboinfo in json.decode(jsonData)) {
          String logo = await getcombologo(comboinfo['combo_id'].toString());
          SoloModel combo = SoloModel(
            comboinfo['combo_id'].toString(),
            comboinfo['combo_name'].toString(),
            comboinfo['description'].toString(),
            comboinfo['price'].toString(),
            logo,
          );
          Combo.add(combo);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getcombologo(String id) async {
    try {
      final response = await MerchantApi().getcombologo(id);
      if (response.message == 'success' && response.result is List) {
        var logo = response.result[0]['meal_image'];
        print('logo: $logo');
        return logo;
      }
    } catch (e) {
      print('Error: $e');
    }
    return '';
  }

//Extra

  Future<void> getextra() async {
    try {
      final response = await MerchantApi().getextra(merchant_id.value);
      print('extra: ${response.message}');
      if (response.message == 'success') {
        print('extra: ${response.result}');
        final jsonData = json.encode(response.result);
        for (var extrainfo in json.decode(jsonData)) {
          String logo = await getextralogo(extrainfo['extra_id'].toString());
          SoloModel extra = SoloModel(
            extrainfo['extra_id'].toString(),
            extrainfo['extra_name'].toString(),
            extrainfo['description'].toString(),
            extrainfo['extra_price'].toString(),
            logo,
          );
          Extra.add(extra);
        }
      }
    } catch (e) {
      print('error: $e');
    }
  }

  Future<String> getextralogo(String id) async {
    try {
      final response = await MerchantApi().getextralogo(id);
      if (response.message == 'success' && response.result is List) {
        var logo = response.result[0]['extra_image'];
        print('logo: $logo');
        return logo;
      }
    } catch (e) {
      print('Error: $e');
    }
    return '';
  }
}
