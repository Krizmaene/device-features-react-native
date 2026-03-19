import {
  View,
  Text,
  Image,
  Alert,
  TextInput,
  Pressable,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import { useState, useContext, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { saveEntries, loadEntries } from '../../services/storage';
import { ThemeContext } from '../../context/ThemeContext';
import { getStyles } from './AddEntryScreenStyles';

import { getAddress } from '../../services/location';
import { sendSavedNotification, requestNotificationPermission } from '../../services/notification';

export default function AddEntryScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [address, setAddress] = useState<string>("");

  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const navigation = useNavigation();
  const { isDark } = useContext(ThemeContext);

  const styles = getStyles(isDark);

  useEffect(() => {
  const initNotifications = async () => {
    try {
      await requestNotificationPermission();
    } catch {
      Alert.alert("Permission required", "Enable notifications");
    }
  };

  initNotifications();
}, []);

  // Take Photo
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Camera access is needed");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.5,
      allowsEditing: true,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);
      getLocation();
    }
  };

  // Use service
  const getLocation = async () => {
    try {
      const place = await getAddress();

      const fullAddress = `${place.name || ''}, ${place.city || ''}, ${place.country || ''}`;
      setAddress(fullAddress);

    } catch (err) {
      Alert.alert("Error", "Failed to get location");
    }
  };

  // Save
  const handleSave = async () => {
    if (!image) return Alert.alert("Error", "Please take a photo.");
    if (!address) return Alert.alert("Error", "Location not ready yet.");
    if (!title.trim()) return Alert.alert("Error", "Title is required.");
    if (!description.trim()) return Alert.alert("Error", "Description is required.");
    if (description.length < 20)
      return Alert.alert("Error", "Description must be at least 20 characters.");

    const newEntry = {
      id: Date.now().toString(),
      image,
      address,
      title,
      description,
    };

    const existing = await loadEntries();
    const updated = [...existing, newEntry];

    await saveEntries(updated);

    // use service
    await sendSavedNotification();

    Alert.alert("Saved!", "Travel entry saved successfully.");

    setImage(null);
    setAddress("");
    setTitle("");
    setDescription("");

    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Add Travel Entry</Text>

            <Pressable
              onPress={takePhoto}
              style={({ pressed }) => [
                styles.photoButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Ionicons name="camera-outline" size={16} color="#fff" />
              <Text style={styles.photoText}>Take Photo</Text>
            </Pressable>
          </View>

          {!image && (
            <Text style={styles.emptyText}>
              Add your travel entry here.
            </Text>
          )}

          {image && (
            <>
              {/* IMAGE */}
              <Image
                source={{ uri: image }}
                style={styles.image}
                resizeMode="contain"
              />

              {/* LOCATION */}
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={16} color="#ff0000" />
                <Text style={styles.locationText}>
                  {address || "Getting location..."}
                </Text>
              </View>

              {/* TITLE */}
              <Text style={styles.label}>
                Title <Text style={styles.required}>*</Text>
              </Text>

              <TextInput
                placeholder="Enter a title..."
                value={title}
                onChangeText={setTitle}
                style={styles.input}
                placeholderTextColor="#999"
              />

              {/* DESCRIPTION */}
              <Text style={styles.label}>
                Description <Text style={styles.required}>*</Text>
              </Text>

              <TextInput
                placeholder="Enter at least 20 characters..."
                value={description}
                onChangeText={setDescription}
                multiline
                style={styles.textArea}
                placeholderTextColor="#999"
              />

              {/* SAVE */}
              <View style={styles.saveContainer}>
                <Pressable
                  onPress={handleSave}
                  style={({ pressed }) => [
                    styles.saveButton,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <Text style={styles.saveText}>Save Entry</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}