import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class Address with Helper {
  Future<ResponceModel> getaddress() async {
    final customer_id = await getcustomerid(); 
    final apk = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.getaddress}');
    final response = await http.post(url, body: {
      'customer_id': customer_id,
      'APK': apk,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print(responseData);

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }

    Future<ResponceModel> addaddress(String address, String geo_code, String latitude, String longitude, String type) async {
    final customer_id = await getcustomerid(); 
    final apk = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.addaddress}');
    final response = await http.post(url, body: {
      'customer_id': customer_id,
      'address': address,
      'geo_code': geo_code,
      'latitude': latitude,
      'longitude': longitude,
      'type': type,
      'APK': apk,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print(responseData);

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }
}
