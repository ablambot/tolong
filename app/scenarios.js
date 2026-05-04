import React from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import HazardCard from "../components/HazardCard";

export default function ScenariosScreen() {
  const crisisScenarios = [
    { title: "WW3 / Global Conflict", desc: "Global conflict preparedness", icon: "earth" },
    { title: "Nuclear", desc: "Blast, fallout & EMP protocols", icon: "warning" },
    { title: "Regional Conflict", desc: "Civilian evacuation planning", icon: "navigate" },
    { title: "Active Combat Zone", desc: "Run/hide decision engine", icon: "shield-half" },
  ];

  const naturalDisasters = [
    { title: "Earthquake", desc: "Structural safety & response", icon: "pulse" },
    { title: "Flood", desc: "Flash flood & slow-rise response", icon: "water" },
    { title: "Tsunami", desc: "Elevation evacuation & warning signs", icon: "analytics" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="px-5 pt-8 pb-4 flex-row items-center justify-between border-b border-slate-800">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
          <Ionicons name="arrow-back" size={24} color="#f8fafc" />
        </TouchableOpacity>
        <Text className="text-slate-50 text-lg font-bold absolute left-0 right-0 text-center -z-10">Briefings</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Crisis Scenarios</Text>
        <View className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden mb-8 shadow-lg">
          {crisisScenarios.map((item, index) => (
            <HazardCard 
              key={index}
              title={item.title}
              description={item.desc}
              icon={item.icon}
              isLast={index === crisisScenarios.length - 1}
            />
          ))}
        </View>

        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Natural Disasters</Text>
        <View className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden mb-12 shadow-lg">
          {naturalDisasters.map((item, index) => (
            <HazardCard 
              key={index}
              title={item.title}
              description={item.desc}
              icon={item.icon}
              isLast={index === naturalDisasters.length - 1}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
