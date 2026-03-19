import {
  View,
  Text,
  FlatList,
  Pressable,
} from 'react-native';
import { useEffect, useState, useContext } from 'react';
import { Ionicons } from '@expo/vector-icons';

import { loadEntries, saveEntries } from '../../services/storage';
import { ThemeContext } from '../../context/ThemeContext';
import { getStyles } from './HomeScreenStyles';

import { Entry } from '../../types/entry';

import EntryItem from '../../components/EntryItem/EntryItem';
import EmptyList from '../../components/EmptyList/EmptyList';
import EntryDetailsModal from '../../components/EntryDetailsModal/EntryDetailsModal';

export default function HomeScreen({ navigation }: any) {
  
  const [entries, setEntries] = useState<Entry[]>([]);
  const [selectedItem, setSelectedItem] = useState<Entry | null>(null);
  const [isModalVisible, setModalVisible] = useState(false);

  const { isDark, toggleTheme } = useContext(ThemeContext);
  const styles = getStyles(isDark);

  const fetchEntries = async () => {
    const data = await loadEntries();
    setEntries(data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchEntries);
    return unsubscribe;
  }, [navigation]);

  const handleDelete = async (id: string) => {
    const updated = entries.filter(item => item.id !== id);
    setEntries(updated);
    await saveEntries(updated);
  };

  const openModal = (item: Entry) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedItem(null);
  };

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Travel Diary</Text>

        <View style={styles.buttonRow}>
          
          {/* THEME */}
          <Pressable onPress={toggleTheme}>
            <Ionicons
              name={isDark ? "sunny-outline" : "moon-outline"}
              size={22}
              color={isDark ? "#fff" : "#000"}
            />
          </Pressable>

          {/* ADD ENTRY */}
          <Pressable
            onPress={() => navigation.navigate('AddEntry')}
            style={({ pressed }) => [
              styles.addButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={styles.addButtonText}>+ Add Entry</Text>
          </Pressable>

        </View>
      </View>

      {/* LIST */}
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <EntryItem
            item={item}
            onDelete={handleDelete}
            isDark={isDark}
            onPress={openModal}
          />
        )}
        ListEmptyComponent={<EmptyList isDark={isDark} />}
      />

      {/* MODAL */}
      <EntryDetailsModal
        visible={isModalVisible}
        item={selectedItem}
        onClose={closeModal}
        onDelete={handleDelete}
        isDark={isDark}
      />
    </View>
  );
}