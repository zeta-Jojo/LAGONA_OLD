import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class ItemPages extends StatelessWidget {
  const ItemPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Item Page'),
        backgroundColor: AppColors.regcolor,
      ),
      body: Center(
        child: const Text(
          'Welcome to the Item Page!',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
