import { StyleSheet } from 'react-native';

export const getStyles = (isDark: boolean) =>
  StyleSheet.create({
    card: {
      backgroundColor: isDark ? '#1a1a1a' : '#fff',
      borderRadius: 20,
      marginBottom: 25,

      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    },

    image: {
      width: '100%',
      height: 200,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },

    content: {
      padding: 20,
    },

    titleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    title: {
      fontSize: 20,
      fontWeight: 'bold',
      color: isDark ? '#fff' : '#000',
      flex: 1,
      fontFamily: 'Poppins_700Bold',
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },

    location: {
      marginLeft: 5,
      fontSize: 15,
      color: '#777', 
      flexShrink: 1,
      fontFamily: 'Poppins_400Regular',
    },

    description: {
      marginTop: 8,
      fontSize: 15,
      color: isDark ? '#ccc' : '#666',
      lineHeight: 18,
      fontFamily: 'Poppins_400Regular',
    },
  });