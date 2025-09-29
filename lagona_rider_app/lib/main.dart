import 'package:flutter/material.dart';
import 'package:lagona_merchant_app/presentation/app.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:lagona_merchant_app/services/my_firebase_messaging_service.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:firebase_analytics/firebase_analytics.dart';
import 'package:firebase_core/firebase_core.dart';



Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  print("📩 Background message received: ${message.messageId}");
}
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();

  await requestPermissions(); // Ensure permissions are granted first
  
  final messagingService = MyFirebaseMessagingService();
  await messagingService.initNotifications();

  runApp(const App());
}



Future<void> requestPermissions() async {
  await Permission.notification.request();
  await Permission.location.request();
  await Permission.locationAlways.request();
  await Permission.storage.request();
  await Permission.photos.request();
  await Permission.videos.request();
  await Permission.audio.request();
}
