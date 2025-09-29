
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/components/navbar.dart';
import 'package:lagona_merchant_app/presentation/pages/index/controllers/index_controller.dart';

class Index extends GetView<IndexControllers> {
  Index({super.key});

  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          Obx(() => controller.getBody()),
        ],
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
      bottomNavigationBar: Obx(() => MyBottomNavBar(
            currentIndex: controller.selectedIndex.value,
            onTap: controller.onNavBarItemTapped,
            activeColor: AppColors.regcolor,
  
          )),
    );
  }
}
