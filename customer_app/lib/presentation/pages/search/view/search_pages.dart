import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';

class SearchPages extends StatelessWidget {
  const SearchPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        elevation: 0,
        leading: IconButton(
          icon: Icon(
            Icons.arrow_back,
            color: AppColors.black,
          ),
          onPressed: () {
            Get.offNamed('home');
          },
        ),
        title: CupertinoTextField(
          placeholder: 'Search',
          padding: const EdgeInsets.symmetric(vertical: 10),
          decoration: BoxDecoration(
            color: const Color(0xFFEFF1F6),
            borderRadius: BorderRadius.circular(10.0),
          ),
          prefix: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 15),
            child: Icon(
              Icons.search,
              color: AppColors.black,
            ),
          ),
          suffix: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 10),
            child: GestureDetector(
              onTap: () {
                // Add your action here
              },
              child: Icon(
                Icons.clear, // Replace this with your desired icon
                color: AppColors.black,
              ),
            ),
          ),
        ),
        backgroundColor: AppColors.white,
      ),
      body: const Center(
        child: Text('Search Page Content'),
      ),
    );
  }
}
