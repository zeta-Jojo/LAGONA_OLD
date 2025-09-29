import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_merchant_app/config.dart';
import 'package:lagona_merchant_app/data/model/response_model.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class OrderApi with Helper {
  Future<ResponseModel> getpending() async {
    final merchant_id = await getmerchant_id();
    // final tokken = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.getpending}');
    final response = await http.post(url, body: {
      'merchant_id': merchant_id.toString(),
      // 'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('getpendingorder: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> gettoapproved() async {
    final merchant_id = await getmerchant_id();
    // final tokken = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.gettoapproved}');
    final response = await http.post(url, body: {
      'merchant_id': merchant_id.toString(),
      // 'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('gettoapproved: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> gettoout() async {
    final merchant_id = await getmerchant_id();
    // final tokken = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.gettoout}');
    final response = await http.post(url, body: {
      'merchant_id': merchant_id.toString(),
      // 'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('gettoout: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> getcomplete() async {
    final merchant_id = await getmerchant_id();
    // final tokken = await gettoken();

    final url = Uri.parse('${Config.apiUrl}${Config.getcomplete}');
    final response = await http.post(url, body: {
      'merchant_id': merchant_id.toString(),
      // 'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('getcomplete: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> getvieworder(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.vieworderdetails}');
    final response = await http.post(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('getcomplete: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> findrider(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.findrider}');
    final response = await http.post(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> assignrider(String orderId, String riderId,
      String deliveryFee, String distance) async {
    final url = Uri.parse('${Config.apiUrl}${Config.assignrider}');
    final response = await http.post(url, body: {
      'order_id': orderId,
      'rider_id': riderId,
      'delivery_fee': deliveryFee,
      'distance': distance,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'] ?? "";
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('status: $status');
    print('responseData: $responseData');

    return ResponseModel(message, status, result, description);
  }

  Future<ResponseModel> findassignrider(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.findassignrider}');
    final response = await http.post(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final description = responseData['description'] ?? "";

    final result = responseData['data'];
    final List<dynamic> parsedResult = (result is List) ? result : [result];

    print('findassignrider: $responseData');

    return ResponseModel(message, status, parsedResult, description);
  }

  Future<ResponseModel> orderreadytopay(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.orderreadytopay}');
    final response = await http.post(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('orderreadytopay: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> sendpaidnotif(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.sendpaidnotif}');
    final response = await http.put(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('sendpaidnotif: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> getpayment(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getpayment}');
    final response = await http.post(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('getpayment: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> approvepayment(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.approvepayment}');
    final response = await http.put(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('approvepayment: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> checkcomplete(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.checkcomplete}');
    final response = await http.post(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('checkcomplete: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

    Future<ResponseModel> riderout(String orderId) async {
    final url = Uri.parse('${Config.apiUrl}${Config.riderout}');
    final response = await http.put(url, body: {'order_id': orderId});

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('riderout: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }
}
