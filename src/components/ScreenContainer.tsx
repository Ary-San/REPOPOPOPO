import React, { ReactNode } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";

export const ScreenContainer = ({ children, scroll = false }: { children: ReactNode; scroll?: boolean }) => (
  <SafeAreaView style={styles.safe}>
    {scroll ? <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView> : <View style={styles.content}>{children}</View>}
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F2F4F7" },
  content: { flexGrow: 1, padding: 18, gap: 14 }
});
