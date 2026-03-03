import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [valor1, setValor1] = useState("");
  const [valor2, setValor2] = useState("");
  const [operador, setOperador] = useState("");
  const [resultado, setResultado] = useState("");

  function soma(a: number, b: number) {
    return a + b;
  }

  function subtracao(a: number, b: number) {
    return a - b;
  }

  function multiplicacao(a: number, b: number) {
    return a * b;
  }

  function divisao(a: number, b: number) {
    return a / b;
  }

  function raizQuadrada(a: number) {
    return Math.sqrt(a);
  }

  const adicionarValor = (numero: string) => {
    if (operador === "") {
      setValor1(valor1 + numero);
    } else {
      setValor2(valor2 + numero);
    }
  };

  const receberValor = (op: string) => {
    setOperador(op);
  };

  const limpar = () => {
    setValor1("");
    setValor2("");
    setOperador("");
    setResultado("");
  };

  const calculo = () => {
    const num1 = Number(valor1);
    const num2 = Number(valor2);

    if (operador === "+") {
      setResultado(soma(num1, num2).toString());
    }

    if (operador === "-") {
      setResultado(subtracao(num1, num2).toString());
    }

    if (operador === "*") {
      setResultado(multiplicacao(num1, num2).toString());
    }

    if (operador === "/") {
      setResultado(divisao(num1, num2).toString());
    }

    if (operador === "√") {
      setResultado(raizQuadrada(num1).toString());
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.borda}>
        <View style={styles.display}>
          <Text style={styles.texto}>
            {valor1} {operador} {valor2}
          </Text>
          <Text style={styles.textoResultado}>{resultado}</Text>
        </View>

        <SafeAreaView style={styles.teclado}>
          <SafeAreaView style={styles.linhaTeclas}>
            <TouchableOpacity onPress={() => adicionarValor("7")}><Text style={styles.tecla}>7</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => adicionarValor("8")}><Text style={styles.tecla}>8</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => adicionarValor("9")}><Text style={styles.tecla}>9</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => receberValor("+")}><Text style={styles.tecla}>+</Text></TouchableOpacity>
          </SafeAreaView>

          <SafeAreaView style={styles.linhaTeclas}>
            <TouchableOpacity onPress={() => adicionarValor("4")}><Text style={styles.tecla}>4</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => adicionarValor("5")}><Text style={styles.tecla}>5</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => adicionarValor("6")}><Text style={styles.tecla}>6</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => receberValor("-")}><Text style={styles.tecla}>-</Text></TouchableOpacity>
          </SafeAreaView>

          <SafeAreaView style={styles.linhaTeclas}>
            <TouchableOpacity onPress={() => adicionarValor("1")}><Text style={styles.tecla}>1</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => adicionarValor("2")}><Text style={styles.tecla}>2</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => adicionarValor("3")}><Text style={styles.tecla}>3</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => receberValor("*")}><Text style={styles.tecla}>*</Text></TouchableOpacity>
          </SafeAreaView>

          <SafeAreaView style={styles.linhaTeclas}>
            <TouchableOpacity onPress={() => adicionarValor("0")}><Text style={styles.tecla}>0</Text></TouchableOpacity>
            <TouchableOpacity onPress={limpar}><Text style={styles.tecla}>C</Text></TouchableOpacity>
            <TouchableOpacity onPress={calculo}><Text style={styles.tecla}>=</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => receberValor("/")}>
              <Text style={styles.tecla}>/</Text>
            </TouchableOpacity>
          </SafeAreaView>

          <SafeAreaView style={styles.linhaTeclas}>
            <View style={{ flex: 3 }} />
            <TouchableOpacity onPress={() => receberValor("√")}>
              <Text style={styles.tecla}>√</Text>
            </TouchableOpacity>
          </SafeAreaView>

        </SafeAreaView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#262d3bff",
    justifyContent: "center",
    alignItems: "center",
  },

  borda: {
    borderWidth: 2,
    width: 300,
    backgroundColor: "#504a4aff",
    borderColor: "#ffffffff",
    padding: 15,
    borderRadius: 10,
  },

  display: {
    width: "100%",
    backgroundColor: "#7aad7dff",
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#000000ff",
    borderRadius: 8,
  },

  texto: {
    color: "#ffffffff",
    fontSize: 18,
  },

  textoResultado: {
    color: "#62df62ff",
    fontSize: 22,
    marginTop: 10,
  },

  teclado: {
    width: "100%",
  },

  linhaTeclas: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  tecla: {
    flex: 1,
    marginHorizontal: 5,
    color: "#2a262eff",
    fontSize: 22,
    backgroundColor: "#ffffffff",
    borderWidth: 1,
    borderColor: "#232c23ff",
    padding: 15,
    textAlign: "center",
    borderRadius: 60,
  },
});