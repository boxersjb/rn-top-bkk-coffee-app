import { Alert, FlatList, StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { CoffeeShop } from '@/type';
import { supabase } from '@/services/supabase';
import { router } from 'expo-router';

export default function Home() {
  // Create state colleges data from supabase and apply to component screen
  const [shops, setShops] = useState<CoffeeShop[]>([]);

  useEffect(() => {
    // Fetch data from supabase and set to state shops
    const fetchShops = async () => {
      const { data, error } = await supabase.from('coffee_shops_tb').select('*').order('name', { ascending: true });
      if (error) {
        Alert.alert('Error', error.message);
        return;
      } else {
        setShops(data as CoffeeShop[]);
      }
    };

    fetchShops();
  }, []);

  const showListShops = ({ item }: { item: CoffeeShop }) => (
    <TouchableOpacity style={styles.cardStyle} onPress={() => router.push({
      pathname: '/detail',
      params: {
        name: item.name,
        district: item.district,
        description: item.description,
        image_url: item.image_url,
        phone: item.phone,
        latitude: item.latitude,
        longitude: item.longitude
      }
    })}>

      <Image source={{ uri: item.image_url }} style={styles.imageStyle} />

      <View style={{ flex: 1 }}>
        <Text style={styles.txtHeader}>{item.name}</Text>
        <Text style={styles.txtSubHeader}>📍{item.district}</Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <View>
      <FlatList data={shops} keyExtractor={(item) => item.id} renderItem={showListShops} />
    </View>
  )
}

const styles = StyleSheet.create({
  txtHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Kanit_700Bold',
  },
  txtSubHeader: {
    fontSize: 16,
    fontFamily: 'Kanit_400Regular',
    color: '#9b9b9b'
  },
  cardStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginVertical: 10,
    backgroundColor: 'white',
    // padding: 10,  
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#9b9b9b',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageStyle: {
    width: 100,
    height: 100,
    borderRadius: 10,
  }
})