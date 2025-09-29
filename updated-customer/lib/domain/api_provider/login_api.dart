import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';
import 'package:firebase_messaging/firebase_messaging.dart';

class LoginApi {
  //   Future<ResponceModel> login(String username, String password) async {

  //   final url = Uri.parse('${Config.apiUrl}${Config.login}');
  //   final response = await http.post(url, body: {
  //     'username': username,
  //     'password': password,
  //   });

  //   final responseData = json.decode(response.body);
  //   final status = response.statusCode;
  //   final message = responseData['msg'];
  //   final result = responseData['data'] ?? [];
  //   final description = responseData['description'] ?? "";

  //   print(responseData);

  //   ResponceModel data = ResponceModel(message, status, result, description);
  //   return data;
  // }

  Future<ResponceModel> login(String username, String password) async {
    final url = Uri.parse('${Config.apiUrl}${Config.login}');
    String? fcmToken = await FirebaseMessaging.instance.getToken();
    if (fcmToken == null) {
      return ResponceModel(
          "FCM Token Error", 500, [], "Could not generate FCM token.");
    }

    final response = await http.post(url, body: {
      'username': username,
      'password': password,
      'fcm_token': fcmToken,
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
