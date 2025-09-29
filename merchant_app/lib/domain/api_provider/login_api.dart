import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_merchant_app/data/model/response_model.dart';
import 'package:lagona_merchant_app/presentation/config.dart';

class LoginApi {
    Future<ResponseModel> login(String username, String password) async {

    final url = Uri.parse('${Config.apiUrl}${Config.login}');
    final response = await http.post(url, body: {
      'username': username,
      'password': password,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print(result);

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

}