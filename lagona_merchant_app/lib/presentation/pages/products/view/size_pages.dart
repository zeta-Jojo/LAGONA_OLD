import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class SizePages extends StatelessWidget {
  const SizePages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Size Page'),
        backgroundColor: AppColors.regcolor,
      ),
      body: Center(
        child: const Text(
          'Welcome to the Size Page!',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
