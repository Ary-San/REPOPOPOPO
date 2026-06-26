import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "./AppButton";

export const ErrorMessage = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <View style={styles.wrap}>
    <Text style={styles.title}>No pudimos completar la accion</Text>
    <Text style={styles.message}>{message}</Text>
    {onRetry ? <AppButton title="Reintentar" variant="secondary" onPress={onRetry} /> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { padding: 14, borderRadius: 8, backgroundColor: "#FFF6F5", borderWidth: 1, borderColor: "#FDA29B", gap: 10 },
  title: { color: "#B42318", fontWeight: "900" },
  message: { color: "#7A271A", lineHeight: 20 }
});
