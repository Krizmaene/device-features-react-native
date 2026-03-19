import { View, Text, Image, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getStyles } from './EntryItemStyles';

export default function EntryItem({ item, onDelete, isDark, onPress }: any) {
  const styles = getStyles(isDark);

  // Confirm delete
  const confirmDelete = () => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete(item.id),
        },
      ]
    );
  };

  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({ pressed }) => [
        styles.card,
        { transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      {/* IMAGE */}
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* CONTENT */}
      <View style={styles.content}>
        
        {/* TITLE + DELETE */}
        <View style={styles.titleRow}>
          <Text style={styles.title}>{item.title}</Text>

          {/* DELETE ICON */}
          <Pressable
            onPress={(e) => {
              e.stopPropagation(); // 🔥 VERY IMPORTANT
              confirmDelete();
            }}
            style={({ pressed }) => ({
              opacity: pressed ? 0.5 : 1,
            })}
          >
            <Ionicons name="trash-outline" size={18} color="#555" />
          </Pressable>
        </View>

        {/* LOCATION */}
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color="#ff0000" />
          <Text style={styles.location}>{item.address}</Text>
        </View>

        {/* DESCRIPTION */}
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

      </View>
    </Pressable>
  );
}