import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ChecklistItem({ title, isCompleted, onToggle, isLast }) {
  return (
    <TouchableOpacity
      className={`flex-row items-center p-5 ${isLast ? "" : "border-b border-slate-800/50"}`}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View className={`w-7 h-7 rounded-full border-2 items-center justify-center mr-4 ${isCompleted ? "bg-emerald-500 border-emerald-500" : "border-slate-600 bg-transparent"}`}>
        {isCompleted && <Ionicons name="checkmark" size={16} color="#022c22" />}
      </View>
      <Text className={`text-base flex-1 ${isCompleted ? "text-slate-500 line-through" : "text-slate-100 font-medium"}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
