import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <View style={styles.wrap}>
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { gap: 3 },
  title: { fontSize: 22, fontWeight: "900", color: "#0B1F3A" },
  subtitle: { color: "#475467", lineHeight: 20 }
});
