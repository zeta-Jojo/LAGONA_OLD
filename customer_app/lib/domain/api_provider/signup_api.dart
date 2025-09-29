import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';

class SignupApi {
    Future<ResponceModel> signup(
      String first_name, String middle_name,
      String last_name, String validid,
      String mobile, String email,
      String username, String password) async {

    final url = Uri.parse('${Config.apiUrl}${Config.signup}');
    final response = await http.post(url, body: {
      'first_name': first_name,
      'middle_name': middle_name,
      'last_name': last_name,
      'validid': validid,
      'mobile': mobile,
      'email': email,
      'username': username,
      'password': password,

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