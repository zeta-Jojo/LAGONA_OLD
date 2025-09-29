import 'package:get/get.dart';
import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'package:flutter/widgets.dart';
import 'package:lagona_merchant_app/presentation/pages/categories/view/categories_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/home_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/orders/view/orders_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/products/view/products_pages.dart';

class IndexControllers extends GetxController {
  var selectedIndex = 0.obs;

  @override
  void onInit() async {
    super.onInit();
  }



  Widget getBody() {
    switch (selectedIndex.value) {
      case 0:
        return HomePages();
      case 1:
        return OrdersPages();
      case 2:
        return CategoriesPages();
      case 3:
        return ProductsPages();
      default:
        return Container();
    }
  }

    void onNavBarItemTapped(int index) {
      selectedIndex.value = index;
  }

}
