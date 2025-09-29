import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:lagona_merchant_app/app/config/app_colors.dart';
import 'package:lagona_merchant_app/presentation/pages/products/controllers/products_controller.dart';

class ProductsPages extends StatelessWidget {
  const ProductsPages({super.key});

  @override
  Widget build(BuildContext context) {
     final ProductsController controller = Get.put(ProductsController());
    return Scaffold(
      appBar: AppBar(
        title: Text('Merchant Name'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        actions: [
          IconButton(
            icon: Icon(Icons.notifications_active_outlined),
            onPressed: () {
              Get.offNamed('/cart');
            },
          ),
          Padding(
            padding: EdgeInsets.symmetric(horizontal: 8.w),
            child: CircleAvatar(
              backgroundImage: AssetImage('assets/images/profile.jpg'),
              radius: 16.r,
            ),
          ),
        ],
      ),
      body: Column(
        children: [
            Flexible(
            flex: 1,
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  _buildStatusContainer('Item', controller),
                  _buildStatusContainer('Category',  controller),
                  _buildStatusContainer('Size',  controller),
                  _buildStatusContainer('Combo',  controller),
                  _buildStatusContainer('Solo',  controller),
                  _buildStatusContainer('Extras',  controller),
                ],
              ),
            ),
          ),
          Flexible(
            flex: 9,
            child:
          Expanded(
            child: ListView.builder(
              itemCount: 10,
              itemBuilder: (context, index) {
                return SizedBox(
                  height: 100.h,
                  child: Card(
                    margin:
                        EdgeInsets.symmetric(vertical: 8.h, horizontal: 10.w),
                    child: ListTile(
                        title: Row(
                      children: [
                        Container(
                          width: 80.w,
                          height: 80.w,
                          decoration: BoxDecoration(
                            color: AppColors.regcolor,
                            borderRadius: BorderRadius.circular(8.r),
                            image: DecorationImage(
                              image: AssetImage('assets/lagona_image.jpg'),
                              fit: BoxFit.fill,
                            ),
                          ),
                        ),
                        Container(
                          width: 220.w,
                          height: 80.w,
                          child: Padding(
                            padding: EdgeInsets.only(left: 15.0),
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  'Product Name ${index + 1}',
                                  style: TextStyle(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 18.0,
                                  ),
                                ),
                                 Text(
                                  '10 items',
                                  style: TextStyle(
                                    fontSize: 18.0,
                                  ),
                                ),
                                //  Text(
                                //   'Available ${index + 1}',
                                //   style: TextStyle(
                                //     fontSize: 18.0,
                                //   ),
                                // ),
                               
                              ],
                            ),
                          ),
                        ),
                        Container(
                          width: 10.w,
                          height: 80.w,
                          child: Center(
                            child: Icon(Icons.arrow_forward_ios, size: 16.r),
                          ),
                        ),
                      ],
                    )),
                  ),
                );
              },
            ),
          ),
          ),
        ],
      ),
       floatingActionButton: FloatingActionButton(
        onPressed: () {
          print('Floating button pressed!');
        },
        backgroundColor: AppColors.regcolor,
        child: Icon(Icons.add),
      ),
    );

  }

    Widget _buildStatusContainer(String text, ProductsController controller) {
    return GestureDetector(
      onTap: () => controller.setSelectedStatus(text),
      child: Obx(() {
        bool isSelected = controller.selectedStatus.value == text;
        return Container(
          margin: EdgeInsets.symmetric(horizontal: 5.0, vertical: 5.0),
          padding: EdgeInsets.all(10.0),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(10.0),
            color: isSelected ? Colors.orange : AppColors.regcolor,
          ),
          child: Row(
            children: [
              SizedBox(width: 8.0),
              Text(
                text,
                style: TextStyle(color: Colors.white),
              ),
               SizedBox(width: 8.0),
            ],
          ),
        );
      }),
    );
  }
}
