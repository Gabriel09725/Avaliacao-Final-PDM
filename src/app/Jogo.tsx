import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const simbolos = ["🥶", "⭐", "⚽", "💕", "🍆", "🍑", "💪", "🐈‍⬛"];
const TEMPO_TURNO = 10;

function criarCartas() {
  const lista = [...simbolos, ...simbolos];

  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }

  return lista.map((simbolo, id) => ({ id, simbolo }));
}

export default function Jogo() {
  const router = useRouter();

  const [cartas, setCartas] = useState(criarCartas);
  const [viradas, setViradas] = useState<number[]>([]);
  const [encontradas, setEncontradas] = useState<number[]>([]);
  const [tentativas, setTentativas] = useState(0);
  const [vez, setVez] = useState(1);
  const [pontos, setPontos] = useState([0, 0]);
  const [tempo, setTempo] = useState(TEMPO_TURNO);

  const terminou = encontradas.length === 16;
  const bloqueado = viradas.length === 2;

  function trocarVez() {
    setVez((v) => (v === 1 ? 2 : 1));
    setTempo(TEMPO_TURNO);
  }

  useEffect(() => {
    if (terminou || bloqueado) return;

    const intervalo = setInterval(() => {
      setTempo((t) => t - 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [terminou, bloqueado]);

  useEffect(() => {
    if (tempo <= 0 && !terminou) {
      setViradas([]);
      trocarVez();
    }
  }, [tempo]);

  function virarCarta(id: number) {
    if (terminou) return;
    if (viradas.length === 2) return;
    if (viradas.includes(id)) return;
    if (encontradas.includes(id)) return;

    const novasViradas = [...viradas, id];
    setViradas(novasViradas);

    if (novasViradas.length === 2) {
      setTentativas(tentativas + 1);

      const [primeira, segunda] = novasViradas;

      if (cartas[primeira].simbolo === cartas[segunda].simbolo) {
        setEncontradas([...encontradas, primeira, segunda]);
        setPontos((p) => {
          const novo = [...p];
          novo[vez - 1] += 1;
          return novo;
        });
        setViradas([]);
        setTempo(TEMPO_TURNO);
      } else {
        setTimeout(() => {
          setViradas([]);
          trocarVez();
        }, 1000);
      }
    }
  }

  function reiniciar() {
    setCartas(criarCartas());
    setViradas([]);
    setEncontradas([]);
    setTentativas(0);
    setVez(1);
    setPontos([0, 0]);
    setTempo(TEMPO_TURNO);
  }

  let resultado = "Empate!";
  if (pontos[0] > pontos[1]) resultado = "Jogador 1 venceu!";
  if (pontos[1] > pontos[0]) resultado = "Adversario venceu!";

  return (
    <View style={styles.container}>
      <View style={styles.placar}>
        <View style={[styles.jogador, vez === 1 && styles.jogadorAtivo1]}>
          <Text style={styles.jogadorNome}>Voce</Text>
          <Text style={styles.jogadorPontos}>{pontos[0]}</Text>
        </View>

        <View style={[styles.jogador, vez === 2 && styles.jogadorAtivo2]}>
          <Text style={styles.jogadorNome}>Adversario</Text>
          <Text style={styles.jogadorPontos}>{pontos[1]}</Text>
        </View>
      </View>

      {!terminou && (
        <View style={[styles.faixa, vez === 1 ? styles.faixa1 : styles.faixa2]}>
          <Text style={styles.faixaTexto}>
            {vez === 1 ? "Sua vez" : "Vez do adversario"}
          </Text>
          <Text style={[styles.tempo, tempo <= 3 && styles.tempoAcabando]}>
            Tempo: {tempo}s
          </Text>
        </View>
      )}

      <Text style={styles.tentativas}>Tentativas: {tentativas}</Text>

      <View style={styles.tabuleiro}>
        {[0, 1, 2, 3].map((linha) => (
          <View key={linha} style={styles.linha}>
            {[0, 1, 2, 3].map((coluna) => {
              const carta = cartas[linha * 4 + coluna];
              const encontrada = encontradas.includes(carta.id);
              const revelada = viradas.includes(carta.id) || encontrada;

              return (
                <Pressable
                  key={carta.id}
                  onPress={() => virarCarta(carta.id)}
                  style={[
                    styles.carta,
                    revelada && styles.cartaRevelada,
                    encontrada && styles.cartaEncontrada,
                  ]}
                >
                  <Text
                    style={[
                      styles.cartaTexto,
                      revelada && styles.cartaTextoRevelado,
                    ]}
                  >
                    {revelada ? carta.simbolo : "?"}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      {terminou && (
        <View style={styles.vitoria}>
          <Text style={styles.vitoriaTitulo}>{resultado}</Text>
          <Text style={styles.vitoriaTexto}>
            Placar: {pontos[0]} x {pontos[1]}
          </Text>
          <Text style={styles.vitoriaTexto}>
            Total de tentativas: {tentativas}
          </Text>
          <Pressable style={styles.botao} onPress={reiniciar}>
            <Text style={styles.botaoTexto}>Jogar novamente</Text>
          </Pressable>
        </View>
      )}

      <Pressable style={styles.botaoVoltar} onPress={() => router.back()}>
        <Text style={styles.botaoVoltarTexto}>Voltar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    gap: 14,
  },
  placar: {
    flexDirection: "row",
    gap: 14,
  },
  jogador: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignItems: "center",
    width: 140,
  },
  jogadorAtivo1: {
    borderColor: "#3a3a41",
    backgroundColor: "#e0e7ff",
  },
  jogadorAtivo2: {
    borderColor: "#3a3a41",
    backgroundColor: "#ffedd5",
  },
  jogadorNome: {
    fontSize: 14,
    color: "#3a3a41",
  },
  jogadorPontos: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e1b4b",
  },
  faixa: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faixa1: {
    backgroundColor: "#3a3a41",
  },
  faixa2: {
    backgroundColor: "#3a3a41",
  },
  faixaTexto: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  tempo: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  tempoAcabando: {
    color: "#fecaca",
  },
  tentativas: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },
  tabuleiro: {
    gap: 10,
  },
  linha: {
    flexDirection: "row",
    gap: 10,
  },
  carta: {
    width: 70,
    height: 70,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },
  cartaRevelada: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#000000",
  },
  cartaEncontrada: {
    backgroundColor: "#bbf7d0",
    borderColor: "#22c55e",
  },
  cartaTexto: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000",
  },
  cartaTextoRevelado: {
    color: "#1e1b4b",
  },
  vitoria: {
    backgroundColor: "#cbfadc",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    gap: 8,
  },
  vitoriaTitulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#16a34a",
  },
  vitoriaTexto: {
    fontSize: 16,
    color: "#374151",
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#ff0000",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 4,
  },
  botaoTexto: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoVoltar: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#ff0000",
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  botaoVoltarTexto: {
    color: "#ff0000",
    fontSize: 16,
    fontWeight: "bold",
  },
});
