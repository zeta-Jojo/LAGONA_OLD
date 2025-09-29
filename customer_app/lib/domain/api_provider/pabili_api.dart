import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';

class PabiliApi {
    Future<ResponceModel> getmerchant() async {

    final url = Uri.parse('${Config.apiUrl}${Config.getallmerchant}');
    final response = await http.get(url);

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