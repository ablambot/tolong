import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import ChecklistItem from "../components/ChecklistItem";

export default function ChecklistScreen() {
  const [items, setItems] = useState([
    { id: 1, title: "Prepare first-aid kit", isCompleted: true },
    { id: 2, title: "Pack non-perishable food", isCompleted: false },
    { id: 3, title: "Store 3 days of water", isCompleted: false },
    { id: 4, title: "Keep important documents safe", isCompleted: false },
    { id: 5, title: "Charge power banks", isCompleted: false },
  ]);

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  };

  const completedCount = items.filter(i => i.isCompleted).length;

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="px-5 pt-8 pb-4 flex-row items-center justify-between border-b border-slate-800">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
          <Ionicons name="arrow-back" size={24} color="#f8fafc" />
        </TouchableOpacity>
        <Text className="text-slate-50 text-lg font-bold absolute left-0 right-0 text-center -z-10">Manifest</Text>
        <View className="w-8" />
      </View>
      
      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        <View className="bg-slate-900 p-6 rounded-3xl border border-slate-800 mb-8 items-center shadow-lg">
          <View className="w-16 h-16 rounded-full bg-emerald-500/10 items-center justify-center mb-3 border border-emerald-500/20">
            <Ionicons name="checkmark-done" size={32} color="#34d399" />
          </View>
          <Text className="text-slate-50 text-xl font-bold mb-1">Survival Kit</Text>
          <Text className="text-slate-400 text-sm text-center">
            {completedCount} of {items.length} items ready
          </Text>
        </View>

        <Text className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Essential Items</Text>
        <View className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden mb-12 shadow-lg">
          {items.map((item, index) => (
            <ChecklistItem
              key={item.id}
              title={item.title}
              isCompleted={item.isCompleted}
              onToggle={() => toggleItem(item.id)}
              isLast={index === items.length - 1}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
