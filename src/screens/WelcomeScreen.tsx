import React from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { ScreenContainer } from "../components/ScreenContainer";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

export const WelcomeScreen = ({ navigation }: Props) => (
  <ScreenContainer>
    <View style={styles.hero}>
      <Text style={styles.kicker}>UTEC Barranco</Text>
      <Text style={styles.title}>Carpool UTEC</Text>
      <Text style={styles.copy}>Viajes compartidos entre estudiantes UTEC</Text>
      <Text style={styles.subcopy}>Publica un asiento, encuentra movilidad y coordina puntos seguros cerca del campus de Barranco.</Text>
    </View>
    <View style={styles.routes}>
      {["Saliendo de UTEC -> Miraflores", "Hacia campus -> Surco", "Punto seguro -> Estacion Bulevar"].map((item) => (
        <View key={item} style={styles.routeCard}>
          <Text style={styles.routeText}>{item}</Text>
        </View>
      ))}
    </View>
    <View style={styles.actions}>
      <AppButton title="Iniciar sesion" onPress={() => navigation.navigate("Login")} />
      <AppButton title="Crear cuenta" variant="secondary" onPress={() => navigation.navigate("Register")} />
    </View>
  </ScreenContainer>
);

const styles = StyleSheet.create({
  hero: { backgroundColor: "#0B1F3A", borderRadius: 8, padding: 22, gap: 10 },
  kicker: { color: "#18A8E0", fontWeight: "900" },
  title: { color: "#fff", fontSize: 38, fontWeight: "900" },
  copy: { color: "#fff", fontSize: 18, fontWeight: "700" },
  subcopy: { color: "#D0D5DD", lineHeight: 22 },
  routes: { gap: 10 },
  routeCard: { backgroundColor: "#fff", padding: 16, borderRadius: 8, borderLeftWidth: 5, borderLeftColor: "#18A8E0" },
  routeText: { color: "#0B1F3A", fontWeight: "800" },
  actions: { marginTop: "auto", gap: 12 }
});
