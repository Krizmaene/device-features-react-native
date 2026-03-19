import { StyleSheet } from 'react-native';

export const getStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#000' : '#f5f5f5',
      paddingHorizontal: 16,
      paddingTop: 24, 
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20, 
    },

    title: {
      fontSize: 30,
      fontWeight: '800',
      color: '#0f63d4',
      fontFamily: 'Poppins_700Bold',
    },

    buttonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
    },

    addButton: {
      backgroundColor: '#0f63d4',
      paddingHorizontal: 15, 
      paddingVertical: 10,
      borderRadius: 25,
      flexDirection: 'row',
      alignItems: 'center',

      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 3,
    },

    addButtonText: {
      color: '#fff',
      fontFamily: 'Poppins_600SemiBold',
    },

    emptyText: {
      textAlign: 'center',
      marginTop: 80, 
      fontSize: 16,
      color: isDark ? '#aaa' : '#555', 
      fontFamily: 'Poppins_400Regular',
    },
  });