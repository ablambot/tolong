import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "TOLONG Disaster Assistant" }}
      />
      <Stack.Screen
        name="assistant"
        options={{ title: "TOL AI Assistant" }}
      />
    </Stack>
  );
}