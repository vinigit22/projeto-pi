import React, { useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  ImageBackground,
  Text,
} from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

import BarraNavegacao           from "./src/components/BarraNavegacao";
import SecaoJogos, { ItemJogo } from "./src/components/SecaoJogos";

const novidades: ItemJogo[] = [
  { id: "1", fonte: require("./assets/elder.png")  },
  { id: "2", fonte: require("./assets/dagger.png") },
];

const jogos: ItemJogo[] = [
  { id: "1", fonte: require("./assets/wow.png")          },
  { id: "2", fonte: require("./assets/ALBIONONLINE.png") },
  { id: "3", fonte: require("./assets/elder.png")        },
  { id: "4", fonte: require("./assets/dagger.png")       },
];

const rpgMesa: ItemJogo[] = [
  { id: "1", fonte: require("./assets/DeD.png")          },
  { id: "2", fonte: require("./assets/rpgdocellbit.png") },
  { id: "3", fonte: require("./assets/tormenta.png")     },
];


function Inicio({ onNavegar }: { onNavegar: (tela: string) => void }) {
  const margens = useSafeAreaInsets();

  return (
    <ImageBackground
      source={require("./assets/fundo1.png")}
      style={estilos.fundo}
      resizeMode="cover"
    >
      <View style={estilos.overlay} />
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[estilos.rolagem, { paddingTop: margens.top + 12 }]}
        showsVerticalScrollIndicator={false}
      >
        <SecaoJogos titulo="NOVIDADES"   dados={novidades} larguraCard={200} alturaCard={110} />
        <SecaoJogos titulo="GAMES"       dados={jogos}     larguraCard={140} alturaCard={80}  />
        <SecaoJogos titulo="RPG DE MESA" dados={rpgMesa}   larguraCard={130} alturaCard={75}  />
        <View style={{ height: 20 }} />
      </ScrollView>

      <BarraNavegacao telaAtiva="Home" onNavegar={onNavegar} />
    </ImageBackground>
  );
}


function TelaComunidade({ onNavegar }: { onNavegar: (tela: string) => void }) {
  return (
    <View style={estilos.telaSimples}>
      <Text style={estilos.telaTexto}>Comunidade</Text>
      <BarraNavegacao telaAtiva="Comunidade" onNavegar={onNavegar} />
    </View>
  );
}

function TelaPesquisar({ onNavegar }: { onNavegar: (tela: string) => void }) {
  return (
    <View style={estilos.telaSimples}>
      <Text style={estilos.telaTexto}>Pesquisar</Text>
      <BarraNavegacao telaAtiva="Pesquisar" onNavegar={onNavegar} />
    </View>
  );
}

function TelaNotificacoes({ onNavegar }: { onNavegar: (tela: string) => void }) {
  return (
    <View style={estilos.telaSimples}>
      <Text style={estilos.telaTexto}>Notificações</Text>
      <BarraNavegacao telaAtiva="Notificações" onNavegar={onNavegar} />
    </View>
  );
}

function TelaPerfil({ onNavegar }: { onNavegar: (tela: string) => void }) {
  return (
    <View style={estilos.telaSimples}>
      <Text style={estilos.telaTexto}>Perfil</Text>
      <BarraNavegacao telaAtiva="Perfil" onNavegar={onNavegar} />
    </View>
  );
}


export default function App() {
  const [telaAtiva, setTelaAtiva] = useState("Home");

  function renderTela() {
    switch (telaAtiva) {
      case "Comunidade":   return <TelaComunidade   onNavegar={setTelaAtiva} />;
      case "Pesquisar":    return <TelaPesquisar    onNavegar={setTelaAtiva} />;
      case "Notificações": return <TelaNotificacoes onNavegar={setTelaAtiva} />;
      case "Perfil":       return <TelaPerfil       onNavegar={setTelaAtiva} />;
      default:             return <Inicio           onNavegar={setTelaAtiva} />;
    }
  }

  return (
    <SafeAreaProvider>
      {renderTela()}
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  fundo:      { flex: 1 },
  overlay:    { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.45)" },
  rolagem:    { paddingHorizontal: 16, paddingBottom: 10 },
  telaSimples: { flex: 1, backgroundColor: "#120c08", justifyContent: "space-between" },
  telaTexto:  { color: "#fff", fontSize: 24, fontWeight: "bold", textAlign: "center", marginTop: 100 },
});