import * as Notifications from 'expo-notifications';

export const setupNotifications = () => {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
};

export const requestNotificationPermission = async () => {
  const { status } = await Notifications.requestPermissionsAsync();

  if (status !== 'granted') {
    throw new Error("Notification permission not granted");
  }
};

export const sendSavedNotification = async () => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Travel Saved 📍",
      body: "Your travel entry has been saved!",
    },
    trigger: null,
  });
};