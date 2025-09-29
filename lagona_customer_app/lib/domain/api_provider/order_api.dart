import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';
import 'package:lagona_customer_app/domain/repository/helper.dart';

class OrderApi with Helper {
  Future<ResponceModel> getorderlist() async {
    final apk = await gettoken();
    final customerid = await getcustomerid();

    final url = Uri.parse('${Config.apiUrl}${Config.orderlist}');
    final response = await http.post(url, body: {
      'customer_id': customerid,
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

    Future<ResponceModel> getorderdetails(String order_id) async {
    final apk = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.orderdetails}');
    final response = await http.post(url, body: {
      'order_id': order_id,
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

  Future<ResponceModel> payorder(String order_id, String attachment) async {
    final apk = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.payorder}');
    final response = await http.put(
      url, body: {
        'APK': apk.toString(),
        'order_id': order_id,
        'payment_screenshots': attachment,
      },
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
