import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    try {
      const userDataJSON = await AsyncStorage.getItem('userData');
      if (userDataJSON) {
        const userData = JSON.parse(userDataJSON);
        const { token, expires } = userData;
        if (token && expires) {
          const currentTime = new Date().getTime();
          if (currentTime <= expires) {
            setTimeout(() => navigation.replace('MainApp'), 1500);
          } else {
            setTimeout(() => navigation.replace('Login'), 1500);
          }
        } else {
          setTimeout(() => navigation.replace('Login'), 1500);
        }
      } else {
        setTimeout(() => navigation.replace('Login'), 1500);
      }
    } catch (error) {
      console.error('Error retrieving token:', error);
      setTimeout(() => navigation.replace('Login'), 1500);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>HobiTrack.</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.info}>Presented By</Text>
        <Text style={[styles.info, { fontWeight: '600' }]}>
          Mobile Programming
        </Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: '800',
    color: 'rgba(40,90,200,1)',
  },
  infoContainer: {
    alignItems: 'center',
    position: 'absolute',
    bottom: 32,
  },
  info: {
    fontSize: 12,
    color: 'rgba(120,130,150,0.6)',
  },
});