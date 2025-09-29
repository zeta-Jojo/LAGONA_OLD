import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_merchant_app/config.dart';
import 'package:lagona_merchant_app/data/model/response_model.dart';
import 'package:lagona_merchant_app/domain/repository/helper.dart';

class HomeApi with Helper {
  Future<ResponseModel> updatestatus(String riderstatus) async {
    final rider_id = await getrider_id();
    final tokken = await gettoken();
    final url = Uri.parse('${Config.apiUrl}${Config.updatestatus}');
    final response = await http.post(url, body: {
      'rider_id': rider_id.toString(),
      'riderStatus': riderstatus,
      'APK': tokken.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print(responseData);

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> getstatus() async {
    final rider_id = await getrider_id();
    final tokken = await gettoken();

    print(tokken);
    final url = Uri.parse('${Config.apiUrl}${Config.getstatus}');
    final response = await http.post(url, body: {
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

  Future<ResponseModel> location(double latitude, double longitude) async {
    final rider_id = await getrider_id();
    final tokken = await gettoken();
    print('tokken: $tokken');
    final url = Uri.parse('${Config.apiUrl}${Config.location}');

    final requestBody = {
      'APK': tokken.toString(),
      'latitude': latitude,
      'longitude': longitude,
      'rider_id': rider_id,
    };

    print('Request Body: ${jsonEncode(requestBody)}');

    final response = await http.put(
      url,
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode(requestBody),
    );

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('Response Data Location: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> getorder() async {
    final tokken = await gettoken();
    final rider_id = await getrider_id();
    final url = Uri.parse('${Config.apiUrl}${Config.getorder}');
    final response = await http.post(url, body: {
      'APK': tokken.toString(),
      'rider_id': rider_id.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('getOrder: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> acceptorder(int order_rider_id) async {
    final tokken = await gettoken();
    final rider_id = await getrider_id();
    final url = Uri.parse('${Config.apiUrl}${Config.acceptorder}');
    final response = await http.put(url, body: {
      'APK': tokken.toString(),
      'order_rider_id': order_rider_id.toString(),
      'rider_id': rider_id.toString(),
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('acceptorder: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> pickuporder(String image) async {
    final order_rider_id = await getorder_ride_id();
    print('order_rider_id: $order_rider_id');
    final tokken = await gettoken();
    final url = Uri.parse('${Config.apiUrl}${Config.pickuporder}');
    final response = await http.put(url, body: {
      'APK': tokken.toString(),
      'order_rider_id': order_rider_id,
      'pickup_image': image,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('pickup: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> dropofforder(String image) async {
    final order_rider_id = await getorder_ride_id();
    final rider_id = await getrider_id();
    print('order_rider_id: $order_rider_id');
    final tokken = await gettoken();
    final url = Uri.parse('${Config.apiUrl}${Config.dropofforder}');
    final response = await http.put(url, body: {
      'APK': tokken.toString(),
      'order_rider_id': order_rider_id,
      'rider_id': rider_id,
      'dropoff_image': image,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('dropoff: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }

  Future<ResponseModel> orderdetails() async {
    final order_id = await getorderid();
    final rider_id = await getrider_id();
    print('order_id: $order_id');
    print('rider_id: $rider_id');
    final tokken = await gettoken();
    final url = Uri.parse('${Config.apiUrl}${Config.orderdetails}');
    final response = await http.post(url, body: {
      'APK': tokken.toString(),
      'order_id': order_id,
      'rider_id': rider_id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('pickdetails: $responseData');

    ResponseModel data = ResponseModel(message, status, result, description);
    return data;
  }
}
