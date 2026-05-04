import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import EmergencyButton from "../components/EmergencyButton";

export default function SOSScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="px-5 pt-8 pb-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 bg-slate-900 rounded-full border border-slate-800">
          <Ionicons name="close" size={24} color="#f8fafc" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center justify-center px-5 pb-20">
        <View className="items-center mb-12">
          <View className="w-20 h-20 rounded-full bg-rose-500/10 items-center justify-center mb-6 border border-rose-500/20">
            <Ionicons name="warning" size={40} color="#fb7185" />
          </View>
          <Text className="text-slate-50 text-3xl font-black mb-3">Emergency SOS</Text>
          <Text className="text-slate-400 text-center text-base leading-6 max-w-[280px]">
            Pressing this button will instantly share your location and send alerts to your emergency contacts.
          </Text>
        </View>
        
        <View className="w-full relative items-center justify-center">
          <View className="absolute w-[280px] h-[280px] rounded-full bg-rose-500/5 animate-ping" />
          <View className="absolute w-[220px] h-[220px] rounded-full bg-rose-500/10" />
          <View className="w-[180px] h-[180px] rounded-full shadow-2xl shadow-rose-500/40">
            <EmergencyButton 
              title="SOS" 
              onPress={() => console.log("SOS TRIGGERED!")} 
            />
          </View>
        </View>

        <View className="flex-row items-center bg-slate-900 px-6 py-3 rounded-full border border-slate-800 mt-16 shadow-lg">
          <Ionicons name="location" size={20} color="#34d399" />
          <Text className="text-slate-300 ml-3 font-semibold">Location tracking active</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
