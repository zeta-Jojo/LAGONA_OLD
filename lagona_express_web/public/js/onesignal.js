window.OneSignal = window.OneSignal || [];
OneSignal.push(function () {
    OneSignal.init({
        appId: "57b7acac-28dc-446f-8132-e4138f026046",
        allowLocalhostAsSecureOrigin: true,
        serviceWorkerPath: '/OneSignalSDKWorker.js',
        notifyButton: {
            enable: true,
        },
        promptOptions: {
            actionMessage: "We'd like to show you notifications for the latest updates.",
            acceptButtonText: "Allow",
            cancelButtonText: "No thanks"
        }
    });

    OneSignal.getUserId().then(function (playerId) {
        if (playerId) {
            OneSignal.setExternalUserId("merchant_1").then(() => {
                console.log("External User ID set:", "merchant_1");

                OneSignal.getExternalUserId().then((externalId) => {
                    console.log("Current OneSignal External User ID:", externalId);
                }).catch((error) => {
                    console.error("Error getting external user ID:", error);
                });

                OneSignal.setSubscription(true).then(() => {
                    console.log("Merchant subscription forced.");
                }).catch((error) => {
                    console.error("Error forcing subscription:", error);
                });
            }).catch((error) => {
                console.error("Error setting External User ID:", error);
            });
        }
    });

    OneSignal.isPushNotificationsEnabled().then((isEnabled) => {
        console.log("Merchant Push Notification Status:", isEnabled);
        if (!isEnabled) {
            console.log("Merchant not subscribed — prompting...");
            OneSignal.showNativePrompt();
        }
    });

    OneSignal.on('notificationDisplay', function (event) {
        console.log('Notification displayed:', event);

        // ✅ Toastr Notification
        toastr.success(`New order #${event.data.order_id} received!`, "New Order");

        // ✅ Play Notification Sound
        playNotificationSound();
    });

    function playNotificationSound() {
        const audio = new Audio('/sounds/new_order.wav');
        audio.play().catch(error => {
            console.error("Error playing notification sound:", error);
        });
    }
});