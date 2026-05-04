import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LowPowerToggle from "../components/LowPowerToggle";

export default function SettingsScreen({ navigation }) {
  const [isLowPowerMode, setIsLowPowerMode] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="px-5 pt-8 pb-4 flex-row items-center justify-between border-b border-slate-800">
        <TouchableOpacity onPress={() => navigation?.goBack()} className="p-2 -ml-2">
          <Ionicons name="arrow-back" size={24} color="#f8fafc" />
        </TouchableOpacity>
        <Text className="text-slate-50 text-lg font-bold absolute left-0 right-0 text-center -z-10">Settings</Text>
        <View className="w-8" />
      </View>
      
      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">System Preferences</Text>
        <View className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden mb-8 shadow-lg">
          <LowPowerToggle 
            isEnabled={isLowPowerMode} 
            onToggle={() => setIsLowPowerMode(!isLowPowerMode)} 
          />
        </View>
        
        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Account</Text>
        <View className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden mb-8 shadow-lg p-5">
          <View className="flex-row items-center mb-4">
            <View className="w-12 h-12 rounded-full bg-blue-500/10 items-center justify-center mr-4 border border-blue-500/20">
              <Ionicons name="people" size={24} color="#60a5fa" />
            </View>
            <View>
              <Text className="text-slate-50 text-base font-bold mb-0.5">Emergency Contacts</Text>
              <Text className="text-slate-400 text-sm">2 contacts synced</Text>
            </View>
          </View>
          <TouchableOpacity className="bg-slate-800 py-3 rounded-xl items-center border border-slate-700">
            <Text className="text-slate-300 font-bold">Manage Contacts</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
