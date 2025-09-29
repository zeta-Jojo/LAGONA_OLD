import 'package:flutter/material.dart';
import 'package:flutter_spinkit/flutter_spinkit.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/components/textfield.dart';
import 'package:lagona_merchant_app/presentation/pages/login/controller/login_controller.dart';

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
                "Login",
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
                  //Get.offNamed('/index');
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
                  // showDialog(
                  //   context: context,
                  //   barrierDismissible: false,
                  //   builder: (BuildContext context) {
                  //     return Dialog(
                  //       //backgroundColor: Colors.transparent,
                  //       child: Container(
                  //         padding: EdgeInsets.all(20),
                  //         decoration: BoxDecoration(
                  //           color: Colors.transparent,
                  //           borderRadius: BorderRadius.circular(10),
                  //         ),
                  //         child: Column(
                  //           mainAxisSize: MainAxisSize.min,
                  //           children: [
                  //             SpinKitFadingCircle(
                  //               color: AppColors.regcolor,
                  //               size: 60.0,
                  //             ),
                  //             SizedBox(height: 20),
                  //           ],
                  //         ),
                  //       ),
                  //     );
                  //   },
                  // );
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
