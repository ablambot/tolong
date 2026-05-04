import React from "react";
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="px-5 pt-8 pb-4 flex-row justify-between items-center">
        <Ionicons name="shield-checkmark" size={28} color="#34d399" />
        <Text className="text-slate-50 text-xl font-bold tracking-widest uppercase">
          Tolong AI
        </Text>
        <TouchableOpacity onPress={() => navigation?.navigate("SettingsScreen")}>
          <Ionicons name="settings-outline" size={24} color="#94a3b8" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {/* Readiness Score */}
        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider mt-4">Readiness Score</Text>
        <View className="bg-slate-900 rounded-3xl p-6 mb-8 border border-slate-800 shadow-lg flex-row items-center">
          <View className="w-24 h-24 rounded-full border-8 border-slate-800 items-center justify-center mr-6 relative">
            <View className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-t-8 border-emerald-400 rotate-45" />
            <Text className="text-emerald-400 text-3xl font-black">8</Text>
            <Text className="text-slate-500 text-xs font-bold uppercase">of 100</Text>
          </View>
          <View className="flex-1">
            <View className="bg-emerald-500/10 px-3 py-1.5 rounded-full self-start mb-2 flex-row items-center border border-emerald-500/20">
              <Ionicons name="checkmark-circle" size={14} color="#34d399" className="mr-1.5" />
              <Text className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Civilian</Text>
            </View>
            <Text className="text-slate-50 text-lg font-bold">Rank: Civilian</Text>
            <Text className="text-slate-400 text-sm mt-1">12 pts to Aware</Text>
          </View>
        </View>

        {/* Get Ready Section */}
        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Get ready</Text>
        <View className="bg-slate-900 rounded-3xl mb-8 border border-slate-800 overflow-hidden shadow-lg">
          <TouchableOpacity 
            className="p-5 border-b border-slate-800/50 flex-row items-center justify-between"
            onPress={() => navigation?.navigate("ChecklistScreen")}
            activeOpacity={0.7}
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-2xl bg-emerald-500/10 items-center justify-center mr-4 border border-emerald-500/20">
                <Ionicons name="list" size={24} color="#34d399" />
              </View>
              <View>
                <Text className="text-slate-50 text-base font-bold mb-0.5">Preparation Checklist</Text>
                <Text className="text-slate-400 text-sm">2 of 6 done — tap to open</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748b" />
          </TouchableOpacity>

          <TouchableOpacity 
            className="p-5 flex-row items-center justify-between"
            onPress={() => navigation?.navigate("SOSScreen")}
            activeOpacity={0.7}
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-2xl bg-rose-500/10 items-center justify-center mr-4 border border-rose-500/20">
                <Ionicons name="warning" size={24} color="#fb7185" />
              </View>
              <View>
                <Text className="text-slate-50 text-base font-bold mb-0.5">Emergency SOS</Text>
                <Text className="text-slate-400 text-sm">Trigger instant alerts</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748b" />
          </TouchableOpacity>
        </View>

        {/* Core Features */}
        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Core Features</Text>
        <View className="flex-row justify-between mb-24">
          <TouchableOpacity 
            className="w-[48%] bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg items-center justify-center"
            onPress={() => navigation?.navigate("AssistantScreen")}
            activeOpacity={0.7}
          >
            <View className="w-14 h-14 rounded-full bg-blue-500/10 items-center justify-center mb-4 border border-blue-500/20">
              <Ionicons name="chatbubbles" size={28} color="#60a5fa" />
            </View>
            <Text className="text-slate-50 font-bold text-lg text-center">Assistant</Text>
            <Text className="text-slate-500 text-xs mt-1 text-center">Offline AI</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className="w-[48%] bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg items-center justify-center"
            onPress={() => navigation?.navigate("HazardMapScreen")}
            activeOpacity={0.7}
          >
            <View className="w-14 h-14 rounded-full bg-orange-500/10 items-center justify-center mb-4 border border-orange-500/20">
              <Ionicons name="map" size={28} color="#fb923c" />
            </View>
            <Text className="text-slate-50 font-bold text-lg text-center">Scenarios</Text>
            <Text className="text-slate-500 text-xs mt-1 text-center">Survival Maps</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
