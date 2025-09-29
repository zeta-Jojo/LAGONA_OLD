import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:geolocator/geolocator.dart';

Future<Position> getCurrentLocation() async {
  bool serviceEnabled;
  LocationPermission permission;

  serviceEnabled = await Geolocator.isLocationServiceEnabled();
  if (!serviceEnabled) {
    return Future.error('Location services are disabled.');
  }
  permission = await Geolocator.checkPermission();
  if (permission == LocationPermission.denied) {
    permission = await Geolocator.requestPermission();
    if (permission == LocationPermission.denied) {
      return Future.error('Location permissions are denied.');
    }
  }

  return await Geolocator.getCurrentPosition();
}


Future<String> getGeolocationName(double latitude, double longitude) async {
  String locationName = '';
  final response = await http.get(Uri.parse(
      'https://geocode.maps.co/reverse?lat=$latitude&lon=$longitude&api_key=65d99e660931a611004109ogd35593a'));

  if (response.statusCode == 200) {
    final responseData = json.decode(response.body);
   

    if (responseData.containsKey('display_name')) {
      locationName = responseData['display_name'];
      return locationName;
    } else {
      throw Exception('display_name not found in response');
    }
  } else {
    throw Exception('Failed to fetch data');
  }
}
