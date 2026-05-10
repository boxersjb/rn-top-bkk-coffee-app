import { Stack } from "expo-router";
import { useFonts, Kanit_400Regular, Kanit_700Bold } from '@expo-google-fonts/kanit';
import { useEffect } from "react";
import * as SplashScreen from 'expo-splash-screen';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
  });

  useEffect(() => {
    if (!fontsLoaded) {
      SplashScreen.preventAutoHideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // or a loading indicator
  }
  
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }}/>
      <Stack.Screen name="home" options={{
        title: 'Top Bangkok Coffee',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: 'bold',
          color: '#fff',
          fontFamily: 'Kanit_700Bold',
        },
        headerStyle: {
          backgroundColor: '#6f4e37',
        },
      }} />
      <Stack.Screen name="detail" options={{
        title: 'Detail',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: 'bold',
          color: '#fff',
          fontFamily: 'Kanit_700Bold',
        },
        headerStyle: {
          backgroundColor: '#6f4e37',
        },
        headerBackButtonDisplayMode: 'minimal',
        headerTintColor: '#fff',
      }} />
    </Stack>
  );
}
