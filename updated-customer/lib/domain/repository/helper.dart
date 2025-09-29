import 'dart:convert';
import 'dart:typed_data';
import 'package:flutter_multi_formatter/formatters/formatter_utils.dart';
import 'package:intl/intl.dart';
import 'dart:io';
import 'package:path_provider/path_provider.dart';

enum APIStatus { success, error }

enum Logtype { clockin, clockout }

mixin class Helper {
  // Safe wrapper for getApplicationDocumentsDirectory to handle platform compatibility
  Future<Directory?> _getSafeDirectory() async {
    try {
      return await getApplicationDocumentsDirectory();
    } catch (e) {
      if (e.toString().contains('MissingPluginException') || 
          e.toString().contains('getApplicationDocumentsDirectory')) {
        print('Path provider not available on this platform: $e');
        return null;
      }
      rethrow;
    }
  }

  Future<String> getcustomerid() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['cus_id'].toString();
  }

  Future<String> getfullname() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['cus_fullname'] as String;
  }

  Future<String> getroletype() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['role_type'].toString();
  }

  Future<String> gettoken() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['token'].toString();
  }

  Future<String> getTokken() async {
    Map<String, dynamic> userinfo = await readJsonToFile('metadata.json');
    return userinfo['APK'].toString();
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
    final directory = await _getSafeDirectory();
    if (directory == null) {
      return []; // Return empty list if directory unavailable
    }
    
    final file = File('${directory.path}/$filePath');

    if (!file.existsSync()) {
      return [];
    }

    String jsonString = await file.readAsString();
    List<dynamic> jsonData = jsonDecode(jsonString);

    return jsonData;
  }

  Future<void> writeJsonToFile1(String fileName, List<dynamic> jsonData) async {
    final directory = await _getSafeDirectory();
    if (directory == null) {
      print('Cannot write file $fileName: storage not available');
      return; // Exit gracefully if directory unavailable
    }
    
    final file = File('${directory.path}/$fileName');

    await file.writeAsString(jsonEncode(jsonData));
  }

  Future<Map<String, dynamic>> readJsonToFile(String filePath) async {
    try {
      final directory = await _getSafeDirectory();
      if (directory == null) {
        // Return default customer data for platform compatibility
        if (filePath.contains('metadata.json')) {
          return {
            'cus_id': '0',
            'cus_fullname': 'Guest User',
            'role_type': 'customer',
            'phone': '',
            'email': '',
          };
        }
        return {}; // Return empty map for other files
      }
      
      final file = File('${directory.path}/$filePath');

      if (!file.existsSync()) {
        return {}; // Return empty map if file doesn't exist
      }
      String jsonString = await file.readAsString();

      Map<String, dynamic> jsonData = jsonDecode(jsonString);

      return jsonData;
    } catch (e) {
      print("Error reading file $filePath: $e");
      return {}; // Return empty map on any other error
    }
  }

  Future<Map<String, dynamic>> readJsonToFile2(String fileName) async {
  try {
    final directory = await _getSafeDirectory();
    if (directory == null) {
      return {}; // Return empty map if directory unavailable
    }
    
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
    final directory = await _getSafeDirectory();
    if (directory == null) {
      print('Cannot write file $fileName: storage not available');
      return; // Exit gracefully if directory unavailable
    }
    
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
      final directory = await _getSafeDirectory();
      if (directory == null) {
        return []; // Return empty list if directory unavailable
      }
      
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
      final directory = await _getSafeDirectory();
      if (directory == null) {
        print('Cannot write file $filePath: storage not available');
        return; // Exit gracefully if directory unavailable
      }
      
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
      final directory = await _getSafeDirectory();
      if (directory == null) {
        print('Cannot write file $filePath: storage not available');
        return; // Exit gracefully if directory unavailable
      }
      
      final file = File('${directory.path}/$filePath');

      String jsonString = jsonEncode(jsonData);

      await file.writeAsString(jsonString);
    } catch (e) {
      print('Error writing file: $e');
    }
  }


  String formatAsCurrency(double value) {
    return toCurrencyString(value.toString());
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
      final directory = await _getSafeDirectory();
      if (directory == null) {
        print('Cannot write file $filename: storage not available');
        return; // Exit gracefully if directory unavailable
      }
      
      final filePath = '${directory.path}/$filename';

      // Write JSON data to file
      final file = File(filePath);

      await file.writeAsString(json.encode(jsonData));
    } catch (e) {}
  }

  Future<Map<String, dynamic>> JsonToFileRead(String filename) async {
    final directory = await _getSafeDirectory();
    if (directory == null) {
      return {}; // Return empty map if directory unavailable
    }
    
    final filePath = '${directory.path}/$filename';
    final file = File(filePath);

    // Check if the file exists
    if (!file.existsSync()) {
      return {}; // Return empty map if file doesn't exist
    }

    // Read the contents of the file
    String jsonString = await file.readAsString();
    // Parse the JSON string into a Map
    Map<String, dynamic> jsonData = jsonDecode(jsonString);

    return jsonData;
  }

  // Safe base64 decode function to handle invalid base64 strings
  Uint8List? safeBase64Decode(String? base64String) {
    try {
      if (base64String == null || base64String.isEmpty) {
        return null;
      }
      
      // Remove any whitespace and make it non-nullable
      String cleanedString = base64String.trim();
      
      // Check if it's a valid base64 string (basic validation)
      if (!RegExp(r'^[A-Za-z0-9+/]*={0,2}$').hasMatch(cleanedString)) {
        print('Invalid base64 characters detected');
        return null;
      }
      
      // Add padding if needed
      while (cleanedString.length % 4 != 0) {
        cleanedString += '=';
      }
      
      // Check minimum length for valid image data
      if (cleanedString.length < 100) {
        print('Base64 string too short to be valid image data');
        return null;
      }
      
      Uint8List decoded = base64Decode(cleanedString);
      
      // Basic image format validation - check for common image headers
      if (decoded.length < 10) {
        print('Decoded data too short to be valid image');
        return null;
      }
      
      // Check for common image file signatures
      bool isValidImage = false;
      
      // JPEG: FF D8 FF
      if (decoded.length >= 3 && decoded[0] == 0xFF && decoded[1] == 0xD8 && decoded[2] == 0xFF) {
        isValidImage = true;
      }
      // PNG: 89 50 4E 47 0D 0A 1A 0A
      else if (decoded.length >= 8 && 
               decoded[0] == 0x89 && decoded[1] == 0x50 && decoded[2] == 0x4E && decoded[3] == 0x47 &&
               decoded[4] == 0x0D && decoded[5] == 0x0A && decoded[6] == 0x1A && decoded[7] == 0x0A) {
        isValidImage = true;
      }
      // GIF: 47 49 46 38
      else if (decoded.length >= 4 && 
               decoded[0] == 0x47 && decoded[1] == 0x49 && decoded[2] == 0x46 && decoded[3] == 0x38) {
        isValidImage = true;
      }
      // WebP: 52 49 46 46 ... 57 45 42 50
      else if (decoded.length >= 12 && 
               decoded[0] == 0x52 && decoded[1] == 0x49 && decoded[2] == 0x46 && decoded[3] == 0x46 &&
               decoded[8] == 0x57 && decoded[9] == 0x45 && decoded[10] == 0x42 && decoded[11] == 0x50) {
        isValidImage = true;
      }
      
      if (!isValidImage) {
        print('Decoded data does not contain valid image file headers');
        return null;
      }
      
      return decoded;
    } catch (e) {
      print('Error decoding base64: $e');
      return null;
    }
  }


}
