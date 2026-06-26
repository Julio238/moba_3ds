import React, { useState, useEffect } from "react";
import { View, Image, Text } from "react-native";

import Login from "./src/telas/Login";
import Cadastro from "./src/telas/Cadastro";
import Catalogo from "./src/telas/Catalogo";
import Carrinho from "./src/telas/Carrinho";
import Historico from "./src/telas/Historico";
import Pagamento from "./src/telas/Pagamento";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [telaAtual, setTelaAtual] = useState("Login");
  const [carrinho, setCarrinho] = useState([]);
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Adicionar item ao carrinho
  const adicionarAoCarrinho = (item) => {
    setCarrinho((prev) => [...prev, item]);
  };

  // Ir para pagamento
  const fecharPedido = () => {
    setTelaAtual("Pagamento");
  };

  // Splash / Loading
  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        {/* REMOVA essa imagem se não tiver a pasta assets */}
      
        <Text
          style={{
            marginTop: 20,
            fontSize: 22,
            fontWeight: "bold",
          }}
        >
          Compras App
        </Text>
      </View>
    );
  }

  // LOGIN
  if (telaAtual === "Login") {
    return (
      <Login
        irParaCatalogo={() => setTelaAtual("Catalogo")}
        irParaCadastro={() => setTelaAtual("Cadastro")}
      />
    );
  }

  // CADASTRO
  if (telaAtual === "Cadastro") {
    return <Cadastro voltar={() => setTelaAtual("Login")} />;
  }

  // CATÁLOGO
  if (telaAtual === "Catalogo") {
    return (
      <Catalogo
        irParaCarrinho={() => setTelaAtual("Carrinho")}
        adicionarAoCarrinho={adicionarAoCarrinho}
      />
    );
  }

  // CARRINHO
  if (telaAtual === "Carrinho") {
    return (
      <Carrinho
        itens={carrinho}
        voltarCatalogo={() => setTelaAtual("Catalogo")}
        fecharPedido={fecharPedido}
        irParaHistorico={() => setTelaAtual("Historico")}
      />
    );
  }

  // PAGAMENTO
  if (telaAtual === "Pagamento") {
    return (
      <Pagamento
        voltarCarrinho={() => setTelaAtual("Carrinho")}
        confirmarPagamento={() => {
          alert("Pagamento confirmado!");

          // Salvar pedido no histórico
          setHistorico((prev) => [...prev, carrinho]);

          // Limpar carrinho
          setCarrinho([]);

          // Ir para histórico
          setTelaAtual("Historico");
        }}
      />
    );
  }

  // HISTÓRICO
  if (telaAtual === "Historico") {
    return (
      <Historico
        pedidos={historico}
        voltarCatalogo={() => setTelaAtual("Catalogo")}
      />
    );
  }

  return null;
}