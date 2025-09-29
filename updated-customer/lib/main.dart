import 'package:flutter/material.dart';
import 'package:lagona_customer_app/services/my_firebase_messaging_service.dart';
import 'package:lagona_customer_app/presentation/app.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:firebase_analytics/firebase_analytics.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:lagona_customer_app/firebase_options.dart';


Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  print("📩 Background message received: ${message.messageId}");
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize Firebase with proper options for all platforms
  await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
  );

  await requestPermissions(); // Ensure permissions are granted first
  
  final messagingService = MyFirebaseMessagingService();
  await messagingService.initNotifications();

  runApp(const App());
}


Future<void> requestPermissions() async {
  await Permission.notification.request();
}