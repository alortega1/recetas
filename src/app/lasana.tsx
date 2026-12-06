import { useRouter } from "expo-router";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

const INGREDIENTES = [
  "Láminas de pasta para lasaña",
  "Carne molida de res",
  "Salsa de tomate y queso mozzarella",
];

const PREPARACION = [
  "1. Preparar la salsa con la carne",
  "2. Armar las capas de pasta, salsa y queso",
  "3. Hornear hasta gratinar",
  "4. Dejar reposar y servir caliente",
];

export default function LasanaScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=1000&q=80",
        }}
        style={styles.heroImage}
        resizeMode="cover"
      />

      <View style={styles.detailCard}>
        <Text style={styles.recipeTitle}>LASAÑA</Text>

        <View style={styles.sectionBox}>
          <Text style={styles.sectionTitle}>INGREDIENTES</Text>
          {INGREDIENTES.map((ingrediente) => (
            <Text key={ingrediente} style={styles.listItem}>
              - {ingrediente}
            </Text>
          ))}
        </View>

        <View style={styles.sectionBox}>
          <Text style={styles.sectionTitle}>PREPARACIÓN</Text>
          {PREPARACION.map((paso) => (
            <Text key={paso} style={styles.listItem}>
              {paso}
            </Text>
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={() => router.push("/")}
        >
          <Text style={styles.backButtonText}>Volver al Inicio</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    paddingBottom: 28,
    maxWidth: 640,
    width: "100%",
    alignSelf: "center",
  },
  heroImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#E2E8F0",
  },
  detailCard: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 18,
    textAlign: "center",
    letterSpacing: 0.6,
  },
  sectionBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#EA580C",
    marginBottom: 10,
    letterSpacing: 0.4,
  },
  listItem: {
    fontSize: 15,
    color: "#1E293B",
    marginBottom: 6,
    lineHeight: 22,
  },
  backButton: {
    backgroundColor: "#0F172A",
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
  },
  backButtonPressed: {
    backgroundColor: "#334155",
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
