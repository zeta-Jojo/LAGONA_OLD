import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class HomeApi with Helper {
    Future<ResponceModel> loadhomemerchant(String type) async {
    final url = Uri.parse('${Config.apiUrl}${Config.typemerchantlimit}');
    final response = await http.post(url, body: {
      'type': type,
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
  Future<ResponceModel> loadmerchant(String type) async {
    final url = Uri.parse('${Config.apiUrl}${Config.typemerchant}');
    final response = await http.post(url, body: {
      'type': type,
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

  Future<ResponceModel> getlogo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getmerchantlogo}');
    final response = await http.post(url, body: {
      'merchant_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }

    Future<ResponceModel> getbadges() async {
    try {
      final customer_id = await getcustomerid();
      final apk = await gettoken();
      final url = Uri.parse('${Config.apiUrl}${Config.badges}');
      final response = await http.post(url, body: {
        'customer_id': customer_id.toString(),
        'APK': apk.toString(),
      });

      final responseData = json.decode(response.body);
      final status = response.statusCode;
      
      // Handle backend crypto/SSL errors
      if (responseData['msg'] is Map && 
          responseData['msg'].toString().contains('ERR_OSSL') ||
          responseData['msg'].toString().contains('Provider routines')) {
        print('Backend SSL/crypto error in badges API: ${responseData['msg']}');
        return ResponceModel('Backend crypto error', status, [], 'SSL/crypto error from server');
      }
      
      final message = responseData['msg'];
      final result = responseData['data'] ?? [];
      final description = responseData['description'] ?? "";

      print('badges: $responseData');

      ResponceModel data = ResponceModel(message, status, result, description);
      return data;
    } catch (e) {
      print('Error fetching badges: $e');
      return ResponceModel('Error', 500, [], 'Failed to fetch badges');
    }
  }
}
