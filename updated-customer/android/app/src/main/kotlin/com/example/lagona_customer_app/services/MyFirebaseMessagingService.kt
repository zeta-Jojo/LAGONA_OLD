package com.example.lagona_customer_app.services

import android.util.Log
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

class MyFirebaseMessagingService : FirebaseMessagingService() {
    override fun onMessageReceived(remoteMessage: RemoteMessage) {
        Log.d("FirebaseMsgService", "📩 Message received: ${remoteMessage.notification?.body}")
    }
}
