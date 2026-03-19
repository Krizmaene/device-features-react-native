import {
  View,
  Text,
  Image,
  Pressable,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getStyles } from './EntryDetailsModalStyles';
import { Alert } from 'react-native';

export default function EntryDetailsModal({
  visible,
  item,
  onClose,
  onDelete,
  isDark,
}: any) {
  const styles = getStyles(isDark);

  if (!item) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        
        <View style={styles.modal}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>{item.title}</Text>

            <Pressable onPress={onClose}>
              <Ionicons name="close" size={24} color="#555" />
            </Pressable>
          </View>

          {/* SCROLLABLE CONTENT */}
          <ScrollView showsVerticalScrollIndicator={false}>
            
            {/* IMAGE */}
            <Image source={{ uri: item.image }} style={styles.image} />

            {/* CONTENT */}
            <View style={styles.content}>
              
              {/* LOCATION */}
              <View style={styles.locationRow}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color="#ff0000"
                />
                <Text style={styles.location}>{item.address}</Text>
              </View>

              {/* 🧾 DESCRIPTION */}
              <Text style={styles.description}>
                {item.description}
              </Text>

              {/* DELETE BUTTON */}
              <Pressable
                onPress={() => {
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
                            onPress: () => {
                                onDelete(item.id);
                                onClose();
                            },
                        },
                    ]
                  );
                }}
                style={({ pressed }) => [
                  styles.deleteButton,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Ionicons name="trash-outline" size={16} color="#fff" />
                <Text style={styles.deleteText}>Delete</Text>
              </Pressable>

            </View>
          </ScrollView>

        </View>
      </View>
    </Modal>
  );
}