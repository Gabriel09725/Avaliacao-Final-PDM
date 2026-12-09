import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Inicio() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jogo da Memoria</Text>
      <Text style={styles.subtitle}>
        Encontre os 8 pares de cartas iguais no menor numero de tentativas.
      </Text>

      <Link href="/Jogo" asChild>
        <Pressable style={styles.buttonPrimary}>
          <Text style={styles.buttonText}>Comecar a jogar</Text>
        </Pressable>
      </Link>

      <Link href="/Sobre" asChild>
        <Pressable style={styles.buttonSecondary}>
          <Text style={styles.buttonSecondaryText}>Sobre</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000000",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#5c626a",
    textAlign: "center",
    marginBottom: 24,
  },
  buttonPrimary: {
    backgroundColor: "#ff0000",
    width: 240,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonSecondary: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#ff0000",
    width: 240,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonSecondaryText: {
    color: "#ff0000",
    fontSize: 18,
    fontWeight: "bold",
  },
});
