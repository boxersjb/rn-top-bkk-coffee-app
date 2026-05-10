import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link, useLocalSearchParams } from 'expo-router'
import MapView, { Marker } from 'react-native-maps'
import * as Linking from 'expo-linking';

export default function Detail() {
  //Collect data from supabase to display screen
  const params = useLocalSearchParams();
  const { name, district, description, image_url, phone, latitude, longitude } = params;

  const hendleCall = () => {
    Linking.openURL(`tel:${phone}`);
  }

  //fuction open google map
  const handleOpenMap = () => {
    // สร้าง URL สำหรับ Google Maps และ Apple Maps
    const googleMapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
    const appleMapsUrl = `maps://maps.apple.com/?q=${params.name}&ll=${latitude},${longitude}`;
 
    // Try to open Google Maps, fallback to Apple Maps
    Linking.canOpenURL(googleMapsUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(googleMapsUrl);
        } else {
          Linking.openURL(appleMapsUrl);
        }
      })
      .catch(() => {
        // Fallback to web Google Maps
        Linking.openURL(`https://maps.google.com/?q=${latitude},${longitude}`);
      });
  };

  return (
    <ScrollView style={styles.container}>
      <Image style={styles.coverImage} source={{ uri: image_url as string}} />

      <Text style={styles.txtHeader}>{name}</Text>
      <Text style={styles.txtDistrict}>📍{district}</Text>
      <Text style={styles.txtDiscription}>{description}</Text>

      <TouchableOpacity style={styles.btnPhone}>
        <Text style={styles.txtPhone} onPress={hendleCall}>📞 {phone}</Text>
      </TouchableOpacity>

      <Text style={styles.txtMap}>แผนที่</Text>
      <MapView
        style={{ height: 300, marginVertical: 20, marginHorizontal: 20 }}
        initialRegion={{
          longitude: parseFloat(longitude as string),
          latitude: parseFloat(latitude as string),
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{
            latitude: parseFloat(latitude as string),
            longitude: parseFloat(longitude as string),
          }}
          title={name as string}
        />
      </MapView>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  txtMap: {
    fontSize: 20,
    fontFamily: 'Kanit_700Bold',
  },
  btnPhone: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    elevation: 3,
    backgroundColor: '#4caf50',
    marginVertical: 10
  },
  container: {
    flex: 1,
    padding: 20,
  },
  coverImage: {
    width: "100%",
    height: 250,
  },
  txtHeader: {
    fontSize: 20,
    fontFamily: 'Kanit_700Bold',
    paddingVertical: 10
  },
  txtDiscription: {
    fontSize: 16,
    fontFamily: 'Kanit_400Regular',
  },
  txtDistrict: {
    fontSize: 16,
    fontFamily: 'Kanit_400Regular',
    color: '#9b9b9b',
  },
  txtPhone: {
    fontSize: 16,
    fontFamily: 'Kanit_400Regular',
    color: '#fff',
  },
});