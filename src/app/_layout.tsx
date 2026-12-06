import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#1E293B" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "700" },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Recetas de Cocina" }} />
      <Stack.Screen name="encebollado" options={{ title: "Encebollado" }} />
      <Stack.Screen name="lasana" options={{ title: "Lasaña" }} />
      <Stack.Screen name="arroz" options={{ title: "Arroz con Pollo" }} />
    </Stack>
  );
}
