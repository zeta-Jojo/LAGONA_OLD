import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_merchant_app/config.dart';
import 'package:lagona_merchant_app/data/model/response_model.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class WalletApi with Helper {
    Future<ResponseModel> getwallet() async {
    final rider_id = await getrider_id();
    final tokken = await gettoken(); 

    final url = Uri.parse('${Config.apiUrl}${Config.getwallet}');
    final response = await http.post(url, body: {
      'rider_id': rider_id.toString(),
      'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";


    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }
    Future<ResponseModel> getloadingstation() async {
    final tokken = await gettoken(); 

    print(tokken);

    final url = Uri.parse('${Config.apiUrl}${Config.getloadingstation}');
    final response = await http.post(url, body: {
      'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('getloadingstation: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

    Future<ResponseModel> submittopup(String station_id, String amount, String attachment) async {
    final tokken = await gettoken();
    final rider_id = await getrider_id(); 

    print(tokken);

    final url = Uri.parse('${Config.apiUrl}${Config.topup}');
    final response = await http.post(url, body: {
      'rider_id': rider_id,
      'station_id': station_id,
      'amount': amount,
      'attachment': attachment,
      'APK': tokken,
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

      Future<ResponseModel> topuphistory() async {
    final tokken = await gettoken();
    final rider_id = await getrider_id(); 

    print(tokken);

    final url = Uri.parse('${Config.apiUrl}${Config.topuphistory}');
    final response = await http.post(url, body: {
      'rider_id': rider_id,
      'APK': tokken,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('Topups: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }
}