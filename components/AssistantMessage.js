import React from "react";
import { View, Text } from "react-native";

export default function AssistantMessage({ text, isUser }) {
  return (
    <View className={`p-4 rounded-3xl max-w-[80%] my-2 shadow-sm ${
      isUser 
        ? "bg-emerald-600 self-end rounded-tr-sm border border-emerald-500" 
        : "bg-slate-800 self-start rounded-tl-sm border border-slate-700"
    }`}>
      <Text className={`${isUser ? "text-emerald-50" : "text-slate-200"} text-base leading-6`}>
        {text}
      </Text>
    </View>
  );
}
