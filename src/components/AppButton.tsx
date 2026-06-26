import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  style?: ViewStyle;
};

export const AppButton = ({ title, onPress, loading, disabled, variant = "primary", style }: Props) => (
  <Pressable
    accessibilityRole="button"
    disabled={disabled || loading}
    onPress={onPress}
    style={({ pressed }) => [
      styles.base,
      styles[variant],
      (disabled || loading) && styles.disabled,
      pressed && styles.pressed,
      style
    ]}
  >
    {loading ? <ActivityIndicator color={variant === "primary" ? "#fff" : "#0B1F3A"} /> : <Text style={[styles.text, variant !== "primary" && styles.darkText]}>{title}</Text>}
  </Pressable>
);

const styles = StyleSheet.create({
  base: { minHeight: 50, borderRadius: 8, paddingHorizontal: 18, alignItems: "center", justifyContent: "center" },
  primary: { backgroundColor: "#0B1F3A" },
  secondary: { backgroundColor: "#E9F7FC", borderWidth: 1, borderColor: "#18A8E0" },
  ghost: { backgroundColor: "transparent" },
  danger: { backgroundColor: "#FDECEC", borderWidth: 1, borderColor: "#D92D20" },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.8 },
  text: { color: "#fff", fontWeight: "700", fontSize: 16 },
  darkText: { color: "#0B1F3A" }
});
