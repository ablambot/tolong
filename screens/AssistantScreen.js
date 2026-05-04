import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AssistantScreen({ navigation }) {
  const [inputText, setInputText] = useState("");

  const suggestions = [
    "How to purify water?",
    "First aid for burns",
    "Nuclear shelter basics",
    "Managing fear in crisis"
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="px-5 pt-8 pb-4 flex-row items-center justify-between border-b border-slate-800">
          <TouchableOpacity onPress={() => navigation?.goBack()} className="p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="#f8fafc" />
          </TouchableOpacity>
          <View className="items-center">
            <Text className="text-slate-50 text-lg font-bold">AI Assistant</Text>
            <Text className="text-slate-400 text-xs">Offline Mode</Text>
          </View>
          <View className="bg-emerald-500/20 px-2 py-1 rounded-md border border-emerald-500/30">
            <Text className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Ready</Text>
          </View>
        </View>

        <ScrollView className="flex-1 px-5 pt-6" contentContainerStyle={{ paddingBottom: 20 }}>
          <View className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl mb-6 flex-row items-center">
            <Ionicons name="information-circle" size={24} color="#60a5fa" />
            <Text className="text-blue-200 text-sm flex-1 mx-3 leading-5">
              No full model loaded. Basic emergency protocols are available.
            </Text>
            <TouchableOpacity className="bg-blue-500/20 px-3 py-1.5 rounded-lg">
              <Text className="text-blue-400 text-xs font-bold uppercase">Load</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row mb-6">
            <View className="w-10 h-10 rounded-full bg-slate-800 items-center justify-center mr-3 border border-slate-700 shadow-sm">
              <Ionicons name="hardware-chip" size={20} color="#34d399" />
            </View>
            <View className="bg-slate-900 border border-slate-800 p-4 rounded-3xl rounded-tl-sm flex-1 shadow-sm">
              <Text className="text-slate-300 text-base leading-6">
                I'm your survival assistant. Ask me anything about emergency preparedness, first aid, shelter, water, food, or any crisis scenario. I work completely offline.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View className="px-5 pb-6 pt-3 bg-slate-950 border-t border-slate-900">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
            {suggestions.map((item, index) => (
              <TouchableOpacity key={index} className="bg-slate-900 border border-slate-800 rounded-full px-4 py-2 mr-3 flex-row items-center shadow-sm">
                <Ionicons name="sparkles" size={14} color="#34d399" className="mr-2" />
                <Text className="text-slate-300 text-sm font-medium">{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <View className="flex-row items-center bg-slate-900 border border-slate-800 rounded-full pl-5 pr-2 py-1.5 shadow-sm">
            <TextInput
              className="flex-1 text-slate-50 h-12 text-base"
              placeholder="Ask anything..."
              placeholderTextColor="#64748b"
              value={inputText}
              onChangeText={setInputText}
            />
            <TouchableOpacity className="w-10 h-10 bg-emerald-500 rounded-full items-center justify-center ml-2 shadow-lg shadow-emerald-500/30">
              <Ionicons name="arrow-up" size={20} color="#022c22" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
