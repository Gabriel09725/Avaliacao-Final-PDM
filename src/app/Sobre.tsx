import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const membrosGrupo = [
  {
    id: "1",
    nome: "Gabriel Colorado de Mello",
    funcao: "Desenvolvedor",
  },
  {
    id: "2",
    nome: "Leonardo Barbosa Cislaghi",
    funcao: "Desenvolvedor",
  },
  {
    id: "3",
    nome: "Rafael Mariano Kleirn",
    funcao: "Desenvolvedor",
  },
];

export default function Sobre() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sobre o Grupo</Text>
      <Text style={styles.subtitle}>
        Este aplicativo de Jogo da Memoria foi desenvolvido para a disciplina de
        Programacao de Dispositivos Moveis, sob orientacao do professor Igor
        Bandasz. O projeto conta com modo por turnos, contagem de tempo por
        jogada, placar e registro de tentativas.
      </Text>

      <View style={styles.infoProjeto}>
        <Text style={styles.infoTitulo}>Dados do Projeto</Text>
        <Text style={styles.infoTexto}>
          Disciplina: Programacao de Dispositivos Moveis
        </Text>
        <Text style={styles.infoTexto}>Professor: Igor Bandasz</Text>
      </View>

      <View style={styles.listaMembros}>
        {membrosGrupo.map((membro) => (
          <View key={membro.id} style={styles.cartaoMembro}>
            <Text style={styles.nomeMembro}>{membro.nome}</Text>
            <Text style={styles.detalheMembro}>Funcao: {membro.funcao}</Text>
          </View>
        ))}
      </View>

      <Pressable style={styles.botaoVoltar} onPress={() => router.back()}>
        <Text style={styles.botaoVoltarTexto}>Voltar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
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
    color: "#000000",
    textAlign: "center",
    marginBottom: 8,
  },
  infoProjeto: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#3a3a41",
    borderRadius: 10,
    padding: 14,
    gap: 6,
  },
  infoTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e1b4b",
  },
  infoTexto: {
    fontSize: 15,
    color: "#374151",
  },
  listaMembros: {
    width: "100%",
    gap: 12,
  },
  cartaoMembro: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
    padding: 14,
    gap: 4,
  },
  nomeMembro: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e1b4b",
  },
  detalheMembro: {
    fontSize: 15,
    color: "#3a3a41",
  },
  botaoVoltar: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#ff0000",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 8,
    width: 240,
    alignItems: "center",
  },
  botaoVoltarTexto: {
    color: "#ff0000",
    fontSize: 16,
    fontWeight: "bold",
  },
});
