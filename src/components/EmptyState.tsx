import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "./AppButton";

export const EmptyState = ({ title, message, cta, onPress }: { title: string; message: string; cta?: string; onPress?: () => void }) => (
  <View style={styles.wrap}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.message}>{message}</Text>
    {cta && onPress ? <AppButton title={cta} onPress={onPress} variant="secondary" /> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { padding: 18, backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#EAECF0", gap: 12 },
  title: { color: "#0B1F3A", fontWeight: "900", fontSize: 18 },
  message: { color: "#475467", lineHeight: 21 }
});
