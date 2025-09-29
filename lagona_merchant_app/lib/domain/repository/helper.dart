import 'dart:convert';
import 'package:intl/intl.dart';
import 'dart:io';
import 'package:path_provider/path_provider.dart';

enum APIStatus { success, error }

enum Logtype { clockin, clockout }

mixin class Helper {
  Future<String> getmerchant_id() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['merchant_id'].toString();
  }

  Future<String> getfullname() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['fullname'] as String;
  }

  Future<String> getroletype() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['role_type'].toString();
  }

  Future<String> gettoken() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['token'].toString();
  }

  Future<String> getmerchantimage() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['image'].toString();
  }

    Future<String> getmerchantcode() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['merchant_code'].toString();
  }

  Future<String> getorderstatus() async {
    Map<String, dynamic> userinfo = await readJsonToFile('orderstatus.json');
    return userinfo['orderstatus'].toString();
  }

  Future<String> getorderid() async {
    Map<String, dynamic> userinfo = await readJsonToFile('orderinfo.json');
    return userinfo['mm_order_id'].toString();
  }

  Future<String> getorder_ride_id() async {
    Map<String, dynamic> userinfo = await readJsonToFile('orderinfo.json');
    return userinfo['mm_order_ride_id'].toString();
  }



  // Future<UserInfoModel> getEmployeeId() async {
  //   Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
  //   UserInfoModel user = UserInfoModel(
  //     userinfo['image'],
  //     userinfo['employeeid'],
  //     userinfo['fullname'],
  //     userinfo['accesstype'],
  //     userinfo['departmentid'],
  //     userinfo['isgeofence'],
  //     userinfo['departmentname'],
  //     userinfo['position'],
  //     userinfo['jobstatus'],
  //     userinfo['accesstypeid'],
  //     userinfo['APK'],
  //   );
  //   return user;
  // }

  Future<bool> serverFileExists() async {
    final file = File('server.json');
    return await file.exists();
  }

  String GetCurrentDatetime() {
    DateTime currentDateTime = DateTime.now();
    String formattedDateTime =
        DateFormat('yyyy-MM-dd HH:mm').format(currentDateTime);
    return formattedDateTime;
  }

  String GetYesterdayDatetime() {
    DateTime yesterday = DateTime.now().subtract(const Duration(days: 1));
    String formattedDateTime = DateFormat('yyyy-MM-dd HH:mm').format(yesterday);
    return formattedDateTime;
  }

  Future<List<dynamic>> readJsonToFile1(String filePath) async {
    final directory = await getApplicationDocumentsDirectory();
    final file = File('${directory.path}/$filePath');

    if (!file.existsSync()) {
      return [];
    }

    String jsonString = await file.readAsString();
    List<dynamic> jsonData = jsonDecode(jsonString);

    return jsonData;
  }

  Future<void> writeJsonToFile1(String fileName, List<dynamic> jsonData) async {
    final directory = await getApplicationDocumentsDirectory();
    final file = File('${directory.path}/$fileName');

    await file.writeAsString(jsonEncode(jsonData));
  }

  Future<Map<String, dynamic>> readJsonToFile(String filePath) async {
    final directory = await getApplicationDocumentsDirectory();
    final file = File('${directory.path}/$filePath');

    if (!file.existsSync()) {}
    String jsonString = await file.readAsString();

    Map<String, dynamic> jsonData = jsonDecode(jsonString);

    return jsonData;
  }

  Future<Map<String, dynamic>> readJsonToFile2(String fileName) async {
  try {
    final directory = await getApplicationDocumentsDirectory();
    final filePath = '${directory.path}/$fileName';
    final file = File(filePath);

    if (await file.exists()) {
      String content = await file.readAsString();
      return jsonDecode(content);
    } else {
      return {}; // Return an empty map if the file does not exist
    }
  } catch (e) {
    print("Error reading file: $e");
    return {};
  }
}
Future<void> writeJsonToFile2(Map<String, dynamic> data, String fileName) async {
  try {
    final directory = await getApplicationDocumentsDirectory();
    final filePath = '${directory.path}/$fileName';
    final file = File(filePath);

    if (!(await file.exists())) {
      await file.create(recursive: true);
    }

    await file.writeAsString(jsonEncode(data));
  } catch (e) {
    print("Error writing file: $e");
  }
}


  Future<List<dynamic>> readJsonToFileoffline(String fileName) async {
    try {
      final directory = await getApplicationDocumentsDirectory();
      final filePath = '${directory.path}/$fileName';
      final file = File(filePath);

      // Check if the file exists
      if (await file.exists()) {
        String fileContent = await file.readAsString();

        // Decode JSON string and ensure it's a List
        final data = json.decode(fileContent);

        // Check if the data is a List
        if (data is List) {
          return data; // Return the List<dynamic>
        } else {
          print("Error: Expected a List but got ${data.runtimeType}");
          return []; // Return an empty list if not a List
        }
      } else {
        print("File does not exist.");
        return []; // Return an empty list if the file doesn't exist
      }
    } catch (e) {
      print("Error reading file: $e");
      return []; // Return an empty list if there is an error
    }
  }

  Future<void> writeJsonToFile(
      Map<String, dynamic> jsnonData, String filePath) async {
    try {
      final directory = await getApplicationDocumentsDirectory();
      final file = File('${directory.path}/$filePath');

      String jsonString = jsonEncode(jsnonData);

      await file.writeAsString(jsonString);
    } catch (e) {}
  }

  Future<String> readFileContent(String filePath) async {
    try {
      File file = File(filePath);
      return await file.readAsString();
    } catch (e) {
      return '';
    }
  }

  Future<void> writeJsonTooffline(
      String filePath, Map<String, dynamic> jsonData) async {
    try {
      final directory = await getApplicationDocumentsDirectory();
      final file = File('${directory.path}/$filePath');

      String jsonString = jsonEncode(jsonData);

      await file.writeAsString(jsonString);
    } catch (e) {
      print('Error writing file: $e');
    }
  }


  Future<void> deleteFile(String filepath) async {
    try {
      File file = File(filepath);

      if (await file.exists()) {
        await file.delete();
      } else {}
    } catch (e) {}
  }

  Future<void> JsonToFileWrite(
      Map<String, dynamic> jsonData, String filename) async {
    try {
      final directory = await getApplicationDocumentsDirectory();
      final filePath = '${directory.path}/$filename';

      // Write JSON data to file
      final file = File(filePath);

      await file.writeAsString(json.encode(jsonData));
    } catch (e) {}
  }

  Future<Map<String, dynamic>> JsonToFileRead(String filename) async {
    final directory = await getApplicationDocumentsDirectory();
    final filePath = '${directory.path}/$filename';
    final file = File(filePath);

    // Check if the file exists
    if (!file.existsSync()) {}

    // Read the contents of the file
    String jsonString = await file.readAsString();
    // Parse the JSON string into a Map
    Map<String, dynamic> jsonData = jsonDecode(jsonString);

    return jsonData;
  }


}
