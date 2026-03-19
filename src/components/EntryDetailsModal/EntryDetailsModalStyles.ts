import { StyleSheet } from 'react-native';

export const getStyles = (isDark: boolean) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 15,
    },

    modal: {
      width: '100%',
      maxHeight: '90%',
      backgroundColor: isDark ? '#1a1a1a' : '#fff',
      borderRadius: 25,
      overflow: 'hidden',
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 15,
      borderBottomWidth: 1,
      borderColor: '#eee',
    },

    title: {
      fontSize: 20,
      fontWeight: 'bold',
      color: isDark ? '#fff' : '#000',
      fontFamily: 'Poppins_700Bold',
    },

    image: {
      width: '100%',
      height: 200,
    },

    content: {
      padding: 15,
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },

    location: {
      marginLeft: 5,
      color: '#777',
      fontFamily: 'Poppins_400Regular',
    },

    description: {
      fontSize: 15,
      lineHeight: 20,
      color: isDark ? '#ccc' : '#444',
      fontFamily: 'Poppins_400Regular',
    },

    deleteButton: {
      alignSelf: 'flex-end',
      marginTop: 20,
      backgroundColor: '#ff1a1a',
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

    deleteText: {
      color: '#fff',
      marginLeft: 6,
      fontFamily: 'Poppins_600SemiBold',
    },
  });