// import 'package:get/get.dart';
// import 'package:flutter/material.dart';
// import 'package:flutter_screenutil/flutter_screenutil.dart';
// import 'package:lagona_customer_app/presentation/router/routes.dart';

// class App extends StatelessWidget {
//   const App({super.key});

//   @override
//   Widget build(BuildContext context) {
//     return GetMaterialApp(
//       debugShowCheckedModeBanner: false,
//       title: 'LAGONA',
//       theme: ThemeData(
//         primaryColor: Colors.white,
//         useMaterial3: false,
//       ),
//       initialRoute: '/index',
//       getPages: Routes.routes,
//       builder: (context, child) {
//         ScreenUtil.init(
//           context,
//           designSize: const Size(430, 932),
//           minTextAdapt: true,
//           splitScreenMode: true,
//         );
//         return child!;
//       },
//     );
//   }
// }



import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_customer_app/presentation/router/routes.dart';

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return ScreenUtilInit(
      designSize: const Size(430, 932),
      minTextAdapt: true,
      splitScreenMode: true,
      builder: (context, child) {
        return GetMaterialApp(
          debugShowCheckedModeBanner: false,
          title: 'LAGONA',
          theme: ThemeData(
            primaryColor: Colors.white,
            useMaterial3: false,
          ),
          initialRoute: '/',
          getPages: Routes.routes,
          home: child,
        );
      },
    );
  }
}

