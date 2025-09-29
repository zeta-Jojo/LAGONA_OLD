import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:lagona_customer_app/config.dart';
import 'package:lagona_customer_app/data/model/response.dart';

class MerchantApi {
  Future<ResponceModel> getmerchant(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getmerchantdetails}');
    final response = await http.post(url, body: {
      'merchant_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }

    Future<ResponceModel> getitem(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getitem}');
    final response = await http.post(url, body: {
      'merchant_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }

    Future<ResponceModel> getitemdetails(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getitemdetails}');
    final response = await http.post(url, body: {
      'item_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('resultsss: $result');

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }

        Future<ResponceModel> getitemlogo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getitemlogo}');
    final response = await http.post(url, body: {
      'item_id': id,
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
   Future<ResponceModel> getsolo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getsolo}');
    final response = await http.post(url, body: {
      'merchant_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }
     Future<ResponceModel> getlogo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getsoloimage}');
    final response = await http.post(url, body: {
      'item_id': id,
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
     Future<ResponceModel> getcombo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getcombo}');
    final response = await http.post(url, body: {
      'merchant_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }
      Future<ResponceModel> getcombologo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getcomboimage}');
    final response = await http.post(url, body: {
      'combo_id': id,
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

     Future<ResponceModel> getextra(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getextra}');
    final response = await http.post(url, body: {
      'merchant_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }
    Future<ResponceModel> getextralogo(String id) async {
    final url = Uri.parse('${Config.apiUrl}${Config.getextraimage}');
    final response = await http.post(url, body: {
      'combo_id': id,
    });

    final responseData = json.decode(response.body);
    final status = response.statusCode;
    final message = responseData['msg'];
    final result = responseData['data'] ?? [];
    final description = responseData['description'] ?? "";

    print('responseData: $responseData');

    ResponceModel data = ResponceModel(message, status, result, description);
    return data;
  }
    
}
