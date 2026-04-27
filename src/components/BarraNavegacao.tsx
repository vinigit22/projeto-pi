import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ITENS_NAVEGACAO = [
  { icone: "home-outline",          rotulo: "Home"         },
  { icone: "people-outline",        rotulo: "Comunidade"   },
  { icone: "search-outline",        rotulo: "Pesquisar"    },
  { icone: "notifications-outline", rotulo: "Notificações" },
  { icone: "person-outline",        rotulo: "Perfil"       },
] as const;


interface Props {
  telaAtiva: string;
  onNavegar: (tela: string) => void;
}

export default function BarraNavegacao({ telaAtiva, onNavegar }: Props) {
  const margens = useSafeAreaInsets();

  return (
    <View style={[estilos.barra, { paddingBottom: margens.bottom + 6 }]}>
      {ITENS_NAVEGACAO.map((item) => {
        const ativo = telaAtiva === item.rotulo;
        return (
          <TouchableOpacity
            key={item.rotulo}
            style={estilos.itemNav}
            onPress={() => onNavegar(item.rotulo)} 
          >
            <Ionicons
              name={item.icone as any}
              size={24}
              color={ativo ? "#D4AF37" : "#aaa"}
            />
            <Text style={[estilos.rotulo, ativo && estilos.rotuloAtivo]}>
              {item.rotulo}
            </Text>
            {ativo && <View style={estilos.indicador} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    flexDirection: "row",
    backgroundColor: "rgba(18,12,8,0.96)",
    borderTopWidth: 1,
    borderTopColor: "rgba(212,175,55,0.25)",
    paddingTop: 10,
    paddingHorizontal: 7,
    gap: 12,
  },
  itemNav: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  rotulo: {
    fontSize: 10,
    color: "#aaa",
  },
  rotuloAtivo: {
    color: "#D4AF37",
    fontWeight: "600",
  },
  indicador: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D4AF37",
    marginTop: 2,
  },
});