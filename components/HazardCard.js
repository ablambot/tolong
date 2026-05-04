import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HazardCard({ title, description, icon, isLast }) {
  return (
    <TouchableOpacity 
      className={`p-5 flex-row items-center ${isLast ? "" : "border-b border-slate-800/50"}`}
      activeOpacity={0.7}
    >
      <View className="w-12 h-12 rounded-2xl bg-orange-500/10 items-center justify-center mr-4 border border-orange-500/20 shadow-sm">
        <Ionicons name={icon || "warning"} size={22} color="#fb923c" />
      </View>
      <View className="flex-1 pr-4">
        <Text className="text-slate-50 text-base font-bold mb-1">{title}</Text>
        <Text className="text-slate-400 text-sm leading-5">{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#64748b" />
    </TouchableOpacity>
  );
}
