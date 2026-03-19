import AsyncStorage from '@react-native-async-storage/async-storage';
import { Entry } from '../types/entry';

const STORAGE_KEY = 'travel_entries';

export const saveEntries = async (entries: Entry[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

export const loadEntries = async (): Promise<Entry[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};