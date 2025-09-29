import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/components/Textfield.dart';
import 'package:lagona_customer_app/presentation/pages/login/controller/login_controller.dart';

class LoginPages extends GetView<LoginController> {
  const LoginPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24),
        child: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              //  Image.asset('assets/lagona_image.jpg'),
              //   const SizedBox(height: 15),
              Text(
                "Customer Login",
                style: TextStyle(
                    fontSize: 28,
                    fontWeight: FontWeight.bold,
                    color: AppColors.regcolor),
              ),
              const SizedBox(height: 8),
              const Text("Please sign in to continue."),
              const SizedBox(height: 24),
              CustomInputField(
                controller: controller.usernameController,
                hintText: "Username",
                icon: Icons.person,
                borderColor: AppColors.regcolor,
              ),
              const SizedBox(height: 16),
              CustomInputField(
                controller: controller.passwordController,
                hintText: "Password",
                icon: Icons.lock,
                obscureText: true,
                borderColor: AppColors.regcolor,
              ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed: () {
                  controller.login();
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.regcolor,
                  minimumSize: const Size(double.infinity, 50),
                ),
                child: const Text("Sign In",
                    style: TextStyle(color: Colors.white)),
              ),
              const SizedBox(height: 16),
              GestureDetector(
                onTap: () {
                  Get.offNamed('/signup');
                },
                child: RichText(
                  text: TextSpan(
                    text: "Don't have an account? ",
                    style: const TextStyle(color: Colors.black),
                    children: [
                      TextSpan(
                        text: "Sign Up",
                        style: TextStyle(color: AppColors.regcolor),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
