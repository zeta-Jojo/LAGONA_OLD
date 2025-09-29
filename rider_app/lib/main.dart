import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/presentation/app.dart';
import 'package:permission_handler/permission_handler.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await requestPermissions();

  runApp(const App());
}

Future<void> requestPermissions() async {
  await Permission.location.request();
  await Permission.locationAlways.request();
  await Permission.storage.request();
  await Permission.photos.request();
  await Permission.videos.request();
  await Permission.audio.request();
}
