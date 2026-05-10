import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { router } from 'expo-router';

export default function Index() {
  //delay 3 seconds before navigating to the Home screen
  useEffect(() => {
    setTimeout(() => {
      router.replace("/home");
    },
      3000);
  }, []);
  
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/coffeeshop.png')} style={styles.imalogo}></Image>

      //app name
      <Text style={styles.txtContainer}>Top BKK Coffee</Text>

      //app description
      <Text style={styles.txtSubContainer}>ที่สุดของร้านกาแฟในกรุงเทพฯ</Text>
      <ActivityIndicator
        size="large"
        color="#6d4c3b"
        style={{ marginTop: 20 }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  txtSubContainer: {
    color: '#6f4e37',
    fontSize: 15,
    fontFamily: 'Kanit_400Regular',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imalogo: {
    width: 150,
    height: 150,
  },
  txtContainer: {
    marginTop: 20,
    color: '#6f4e37',
    fontSize: 25,
    fontWeight: 'bold',
    fontFamily: 'Kanit_700Bold',
  },
})