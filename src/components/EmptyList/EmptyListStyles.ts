import { StyleSheet } from 'react-native';

export const getStyles = (isDark: boolean) =>
  StyleSheet.create({
    text: {
      textAlign: 'center',
      marginTop: 50,
      color: isDark ? '#fff' : '#000',
      fontFamily: 'Poppins_400Regular',
    },
  });