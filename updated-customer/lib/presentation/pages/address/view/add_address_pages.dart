import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:lagona_customer_app/app/config/app_colors.dart';
import 'package:lagona_customer_app/presentation/pages/address/controller/address_controller.dart';

class AddAddressPages extends GetView<AddressController> {
  const AddAddressPages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Add Address'),
        backgroundColor: AppColors.regcolor,
        elevation: 0,
        automaticallyImplyLeading: false,
        leading: IconButton(
          icon: const Icon(
            Icons.arrow_back,
            color: Colors.white,
          ),
          onPressed: () {
            Get.offNamed('/home');
          },
        ),
      ),
body: Obx(() {
  if (controller.currentLocation.value.isEmpty || 
      controller.activelocation.value == LatLng(0.00, 0.00)) {
    return const Center(
      child: CircularProgressIndicator(),
    );
  } else {
    return Stack(
      children: [
        Column(
          children: [
            SizedBox(
              width: MediaQuery.of(context).size.width,
              height: MediaQuery.of(context).size.height - 100,
              child: FlutterMap(
                mapController: controller.mapController,
                options: MapOptions(
                  initialCenter: controller.activelocation.value,
                  initialZoom: 17,
                  onTap: (tapPosition, latLng) {
                    controller.activelocation.value = latLng;
                    controller.pinaddress(latLng);
                  },
                ),
                children: [
                  TileLayer(
                    urlTemplate:
                        'https://{s}.google.com/maps/vt?x={x}&y={y}&z={z}&s=Ga',
                    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
                  ),
                  MarkerLayer(
                    markers: [
                      Marker(
                        point: controller.activelocation.value,
                        width: 50,
                        height: 50,
                        child: const Icon(
                          Icons.location_on,
                          color: Colors.red,
                          size: 40,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
        Positioned(
          bottom: 0,
          left: 0,
          right: 0,
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: const BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.only(
                topLeft: Radius.circular(20),
                topRight: Radius.circular(20),
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black26,
                  blurRadius: 10,
                  spreadRadius: 2,
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(
                      Icons.location_pin,
                      color: Colors.red,
                      size: 24,
                    ),
                    const SizedBox(width: 5),
                    Expanded(
                      child: Obx(() => Padding(
                            padding:
                                const EdgeInsets.symmetric(horizontal: 15),
                            child: Text(
                              controller.currentLocation.value,
                              style: const TextStyle(
                                color: Colors.black,
                                fontSize: 15,
                                fontWeight: FontWeight.w400,
                              ),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          )),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Obx(() => Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        ChoiceChip(
                          label: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(Icons.home,
                                  color:
                                      controller.addressType.value == "Home"
                                          ? Colors.white
                                          : Colors.black),
                              const SizedBox(width: 5),
                              const Text("Home"),
                            ],
                          ),
                          selected: controller.addressType.value == "Home",
                          onSelected: (selected) {
                            if (selected) {
                              controller.addressType.value = "Home";
                              print(controller.addressType.value);
                            }
                          },
                          selectedColor: AppColors.regcolor,
                          backgroundColor: Colors.grey[200],
                          labelStyle: TextStyle(
                              color: controller.addressType.value == "Home"
                                  ? Colors.white
                                  : Colors.black),
                        ),
                        const SizedBox(width: 10),
                        ChoiceChip(
                          label: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(Icons.work,
                                  color:
                                      controller.addressType.value == "Office"
                                          ? Colors.white
                                          : Colors.black),
                              const SizedBox(width: 5),
                              const Text("Office"),
                            ],
                          ),
                          selected: controller.addressType.value == "Office",
                          onSelected: (selected) {
                            if (selected) {
                              controller.addressType.value = "Office";
                              print(controller.addressType.value);
                            }
                          },
                          selectedColor: AppColors.regcolor,
                          backgroundColor: Colors.grey[200],
                          labelStyle: TextStyle(
                              color: controller.addressType.value == "Office"
                                  ? Colors.white
                                  : Colors.black),
                        ),
                      ],
                    )),
                const SizedBox(height: 12),
                ElevatedButton(
                  onPressed: () {
                    controller.addaddress();
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.regcolor,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                    minimumSize: const Size(double.infinity, 50),
                  ),
                  child: const Text(
                    'Add Address Details',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}),

    );
  }
}
