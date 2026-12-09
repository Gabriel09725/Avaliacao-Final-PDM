import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#ff0000" },
        headerTintColor: "#ffffff",
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: "#eef2ff" },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Boas-vindas" }} />
      <Stack.Screen name="jogo" options={{ title: "Jogo da Memoria" }} />
      <Stack.Screen name="sobre" options={{ title: "Sobre" }} />
    </Stack>
  );
}
