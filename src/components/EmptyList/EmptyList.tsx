import { View, Text } from 'react-native';
import { getStyles } from './EmptyListStyles';

export default function EmptyList({ isDark }: any) {
  const styles = getStyles(isDark);

  return (
    <View>
      <Text style={styles.text}>No entries yet.</Text>
    </View>
  );
}