import * as Linking from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function Detail() {
  //สร้างข้อมูลเก็บตัวแปรที่รับมาจากหน้า Home ผ่าน params
  const params = useLocalSearchParams();

  //ฟังก์แชันเปิดแอปโทรศัพท์
  const handleCallApp = () => {
    const phoneNumber = params.phone as string;
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url);
  }

  const handleOpenMapApp = () => {
    // สร้างตัวแปรสำหรับเปิด Google Maps
    const googleMap = `https://maps.google.com/?q=${params.name}&ll=${params.latitude},${params.longitude}`;

    //สร้างตัวแปรเพื่อเปิด Apple Maps 
    const appleMap = `https://maps.apple.com/?q=${params.name}&ll=${params.latitude},${params.longitude}`;

    Linking.canOpenURL(googleMap).then((supported) => {
      if (supported) {
        Linking.openURL(googleMap);
      } else {
        Linking.openURL(appleMap);
      }
    });

  };

  return (
    <ScrollView style={{ flex: 1, }}>
      <Image source={{ uri: params.image_url as string }}
        style={{ width: "100%", height: 200 }}
      />

      <View style={{ padding: 15, gap: 10 }}>
        <Text style={{ fontFamily: "Kanit_700Bold", fontSize: 24, fontWeight: 'bold' }}>
          {params.name as string}
        </Text>
        <Text style={{ fontFamily: "Kanit_400Regular", fontSize: 16, color: "#b3b3b3" }}>
          {params.district as string}
        </Text>
        <Text style={{ fontFamily: "Kanit_400Regular", fontSize: 16, }}>
          {params.description as string}
        </Text>

        <TouchableOpacity onPress={handleCallApp}
          style={{ backgroundColor: "#25aa2c", marginTop: 10, paddingVertical: 15, borderRadius: 5, alignItems: "center" }}>
          <Text style={{ fontFamily: "Kanit_400Regular", fontSize: 18, color: "white" }}>
            📞 โทร {params.phone as string}
          </Text>
        </TouchableOpacity>

        <Text style={{ fontFamily: "Kanit_700Bold", fontSize: 20, marginTop: 20, fontWeight: 'bold' }}>
          แผนที่ร้าน
        </Text>

        <MapView
          style={{ width: "100%", height: 300, marginTop: 10 }}
          initialRegion={{
            latitude: parseFloat(params.latitude as string),
            longitude: parseFloat(params.longitude as string),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: parseFloat(params.latitude as string),
              longitude: parseFloat(params.longitude as string),
            }}
            title={params.name as string}
            description={params.district as string}
          />
        </MapView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({})