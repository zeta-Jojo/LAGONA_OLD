import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class ExtrasPages extends StatelessWidget {
  const ExtrasPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Extras Page'),
        backgroundColor: AppColors.regcolor,
      ),
      body: Center(
        child: const Text(
          'Welcome to the Extras Page!',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
