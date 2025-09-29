import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_merchant_app/config.dart';
import 'package:lagona_merchant_app/data/model/response_model.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class HistoryApi with Helper {
    Future<ResponseModel> gethistory(String date) async {
    final rider_id = await getrider_id();
    final tokken = await gettoken();
    final url = Uri.parse('${Config.apiUrl}${Config.orderhistory}');
    final response = await http.post(url, body: {
      'date': date,
      'rider_id': rider_id.toString(),
      'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('responseData: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

}