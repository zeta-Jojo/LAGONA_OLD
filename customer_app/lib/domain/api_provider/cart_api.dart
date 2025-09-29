import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class CartApi with Helper {
  Future<ResponceModel> calculatedelfees(
      String merchant_id, String address_id) async {
    final apk = await gettoken();

    print('merchant_id:$merchant_id');
    print('address_id$address_id');

    final url = Uri.parse('${Config.apiUrl}${Config.calculatedelfee}');
    final response = await http.post(url, body: {
      'merchant_id': merchant_id,
      'address_id': address_id,
      'APK': apk,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'] ?? "";
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print(responseData);

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }

Future<ResponceModel> checkout(orderData) async {
  final apk = await gettoken();
  print(apk);

  final url = Uri.parse('${Config.apiUrl}${Config.checkout}');
  
  // Print the JSON-encoded order data before sending the request
  final encodedBody = jsonEncode(orderData);
  print("Request Body: $encodedBody");

  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
    },
    body: encodedBody,
  );

  final responseData = json.decode(response.body);
  final status = response.statusCode;
  final message = responseData['msg'] ?? "";
  final result = responseData['data'] ?? [];
  final description = responseData['description'] ?? "";

  print(responseData);

  return ResponceModel(message, status, result, description);
}


}
