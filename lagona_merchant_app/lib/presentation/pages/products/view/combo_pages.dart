import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';

class ComboPages extends StatelessWidget {
  const ComboPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Combo Page'),
        backgroundColor: AppColors.regcolor,
      ),
      body: Center(
        child: const Text(
          'Welcome to the Combo Page!',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
