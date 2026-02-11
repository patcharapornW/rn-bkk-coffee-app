import { useEffect } from "react";
import {
  Kanit_400Regular, Kanit_600SemiBold, Kanit_700Bold, useFonts,
} from "@expo-google-fonts/kanit";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Background } from "@react-navigation/elements";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  //------------------------------------------------
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
    Kanit_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) { SplashScreen.hideAsync(); }
  }, [fontsLoaded])

  if (!fontsLoaded) {
    return null;
  }
  //------------------------------------------------

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="home" options={{

        title: "Top 10 Bangkok Coffee",
        headerBackButtonDisplayMode: "minimal",
        headerTitleAlign: "center",
        headerTitleStyle: {
          fontFamily: "Kanit_400Regular",
          fontSize: 20,
          color: "#fff",
        },
        headerStyle: {
          backgroundColor: "#3f321f",
        },
      }} />
      <Stack.Screen
        name="detail"
        options={{
          title: "รายละเอียดร้าน",
          headerBackButtonDisplayMode: "minimal",
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontFamily: "Kanit_400Regular",
            fontSize: 20,
            color: "#fff",
          },
          headerStyle: {
            backgroundColor: "#3f321f",
          },
        }}
      />
    </Stack>

  );
}
//--------------------------------
