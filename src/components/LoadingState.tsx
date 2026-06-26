import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export const LoadingState = ({ message = "Cargando datos de Carpool UTEC..." }: { message?: string }) => (
  <View style={styles.wrap}>
    <ActivityIndicator color="#18A8E0" size="large" />
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, padding: 24 },
  text: { color: "#475467", textAlign: "center" }
});
