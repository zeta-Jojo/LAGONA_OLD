import 'package:get/get.dart';
import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'package:flutter/widgets.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';
import 'package:lagona_merchant_app/presentation/pages/history/view/history_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/delivery_order.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/pickup_order.dart';
import 'package:lagona_merchant_app/presentation/pages/profile/view/profile_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/home/view/home_pages.dart';
import 'package:lagona_merchant_app/presentation/pages/wallet/view/wallet_pages.dart';

class IndexControllers extends GetxController with Helper {
  var selectedIndex = 0.obs;
  var orderStatus = 'waiting'.obs;

  @override
  Future<void> onInit() async {
    super.onInit();
    await orderstatus();
  }

  Future<void> orderstatus() async {
    orderStatus.value = await getorderstatus();
    print('orderStatus: $orderStatus');
  }

  Widget getBody() {
    if (selectedIndex.value == 0) {
      if (orderStatus.value == 'waiting') {
        return HomePages();
      } else if (orderStatus.value == 'accepted') {
        return PickupOrder();
      } else if (orderStatus.value == 'pickup') {
        return DeliveryOrder();
      }
    }
    switch (selectedIndex.value) {
      case 1:
        return HistoryPages();
      case 2:
        return WalletPages();
      case 3:
        return ProfilePages();
      default:
        return Container();
    }
  }

  void onNavBarItemTapped(int index) {
    selectedIndex.value = index;
  }
}
