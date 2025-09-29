import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class SoloPages extends StatelessWidget {
  const SoloPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Solo Page'),
        backgroundColor: AppColors.regcolor,
      ),
      body: Center(
        child: const Text(
          'Welcome to the Solo Page!',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
