import { StyleSheet } from 'react-native';

export const getStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 20,
      backgroundColor: isDark ? '#000' : '#f5f5f5',
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },

    title: {
      fontSize: 30,
      color: '#0f63d4',
      fontFamily: 'Poppins_700Bold',
    },

    photoButton: {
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

    photoText: {
      color: '#fff',
      marginLeft: 5,
      fontFamily: 'Poppins_600SemiBold',
    },

    emptyText: {
      textAlign: 'center',
      marginTop: 50,
      color: isDark ? '#fff' : '#000',
      fontFamily: 'Poppins_400Regular',
    },

    image: {
      width: '100%',
      height: 220,
      borderRadius: 15,
      marginBottom: 10,
      backgroundColor: '#000',
        
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },

    locationText: {
      marginLeft: 5,
      color: '#777',
      fontSize: 15,
      flexShrink: 1,
      fontFamily: 'Poppins_400Regular',
    },

    label: {
      marginTop: 8,
      marginBottom: 5,
      fontFamily: 'Poppins_600SemiBold',
      fontSize: 15,
      color: isDark ? '#fff' : '#000',
    },

    required: {
      color: '#ff0000',
    },

    input: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 25,
      paddingHorizontal: 15,
      paddingVertical: 10,
      marginBottom: 10,
      fontSize: 14,
      backgroundColor: isDark ? '#1a1a1a' : '#fff',
      color: isDark ? '#fff' : '#000',
    },

    textArea: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 20,
      paddingHorizontal: 15,
      paddingVertical: 12,
      height: 110,
      textAlignVertical: 'top',
      fontSize: 14,
      backgroundColor: isDark ? '#1a1a1a' : '#fff',
      color: isDark ? '#fff' : '#000',
    },

    saveContainer: {
      alignItems: 'flex-end',
      marginTop: 15,
    },

    saveButton: {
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

    saveText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 14,
      fontFamily: 'Poppins_600SemiBold',
    },
  });