import React from "react";
import { TouchableOpacity, Text } from "react-native";

export default function EmergencyButton({ title, onPress }) {
  return (
    <TouchableOpacity
      className="bg-rose-500 rounded-full items-center justify-center w-full h-full shadow-lg border-4 border-rose-400/50"
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text className="text-rose-50 text-2xl font-black uppercase tracking-widest">
        {title || "SOS"}
      </Text>
    </TouchableOpacity>
  );
}
