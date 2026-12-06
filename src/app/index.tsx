import { useRouter } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface RecetaCardItem {
  id: string;
  titulo: string;
  subtitulo: string;
  imagen: string;
  ruta: "/encebollado" | "/lasana" | "/arroz";
}

const RECETAS: RecetaCardItem[] = [
  {
    id: "1",
    titulo: "Encebollado",
    subtitulo: "Plato tradicional con pescado, yuca y curtido de cebolla",
    imagen:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    ruta: "/encebollado",
  },
  {
    id: "2",
    titulo: "Lasaña",
    subtitulo: "Capas de pasta horneada con salsa de carne, queso y bechamel",
    imagen:
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
    ruta: "/lasana",
  },
  {
    id: "3",
    titulo: "Arroz con Pollo",
    subtitulo: "Arroz sazonado con pollo tierno, vegetales y especias",
    imagen:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    ruta: "/arroz",
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerBanner}>
        <Text style={styles.mainTitle}>RECETAS DE COCINA</Text>
        <Text style={styles.headerSubtitle}>
          Selecciona una receta para ver sus ingredientes y preparación
        </Text>
      </View>

      {RECETAS.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image
            source={{ uri: item.imagen }}
            style={styles.cardImage}
            resizeMode="cover"
          />

          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>{item.titulo}</Text>
            <Text style={styles.cardDescription}>{item.subtitulo}</Text>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => router.push(item.ruta)}
            >
              <Text style={styles.buttonText}>Ver Receta</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
    maxWidth: 600,
    width: "100%",
    alignSelf: "center",
  },
  headerBanner: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.6,
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#CBD5E1",
    textAlign: "center",
    marginTop: 6,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 185,
    backgroundColor: "#E2E8F0",
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 14,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#EA580C",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonPressed: {
    backgroundColor: "#C2410C",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
