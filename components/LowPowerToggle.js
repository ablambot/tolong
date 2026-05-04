import React from "react";
import { View, Text, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LowPowerToggle({ isEnabled, onToggle }) {
  return (
    <View className="p-5 flex-row items-center justify-between">
      <View className="flex-row items-center flex-1">
        <View className="w-12 h-12 rounded-2xl bg-emerald-500/10 items-center justify-center mr-4 border border-emerald-500/20">
          <Ionicons name="battery-half" size={24} color="#34d399" />
        </View>
        <View className="flex-1 pr-4">
          <Text className="text-slate-50 text-base font-bold mb-0.5">Low Power Mode</Text>
          <Text className="text-slate-400 text-sm leading-5">Disables heavy animations & reduces background sync</Text>
        </View>
      </View>
      <Switch
        trackColor={{ false: "#334155", true: "#059669" }}
        thumbColor={isEnabled ? "#ffffff" : "#94a3b8"}
        ios_backgroundColor="#334155"
        onValueChange={onToggle}
        value={isEnabled}
      />
    </View>
  );
}
