import 'dart:convert';

import 'package:get/get.dart';
import 'package:lagona_customer_app/data/model/pabili_model.dart';
import 'package:lagona_customer_app/domain/api_provider/home_api.dart';
import 'package:lagona_customer_app/domain/api_provider/pabili_api.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class PabiliController extends GetxController with Helper {

  var Merchant = <PabiliModel>[].obs;

  @override
  void onInit() {
    super.onInit();
    getmerchant();
  }

  Future<void> getmerchant() async {
    try{
      final response = await PabiliApi().getmerchant();
      if (response.message == 'success') {
        final jsonData = json.encode(response.result);
        for (var merchantinfo in json.decode(jsonData)){
          String logo = await getlogo(merchantinfo['merchant_id'].toString());
          PabiliModel merchant = PabiliModel(
          merchantinfo['merchant_id'].toString(),
          merchantinfo['merchant_code'].toString(),
          merchantinfo['business_name'].toString(),
          merchantinfo['business_branch'].toString(),
          logo,
          );
          Merchant.add(merchant);
        }
        
      }
    }
    catch(e){}
  }

  Future<String> getlogo(String id) async {
  try {
    final response = await HomeApi().getlogo(id);
    if (response.message == 'success' && response.result is List) {
      var logo = response.result[0]['logo']; 
      print('logo: $logo'); 
      return logo;  
    }
  } catch (e) {
    print('Error: $e');
  }
  return '';
}

}
