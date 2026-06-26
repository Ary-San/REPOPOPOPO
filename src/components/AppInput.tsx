import React from "react";
import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  error?: string | null;
};

export const AppInput = ({ label, error, multiline, ...inputProps }: Props) => (
  <View style={styles.wrap}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      {...inputProps}
      multiline={multiline}
      placeholderTextColor="#7A8492"
      style={[styles.input, multiline && styles.multiline, error && styles.errorInput]}
    />
    {error ? <Text style={styles.error}>{error}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { gap: 6, marginBottom: 14 },
  label: { color: "#0B1F3A", fontWeight: "700", fontSize: 14 },
  input: { minHeight: 48, borderRadius: 8, borderWidth: 1, borderColor: "#D0D5DD", paddingHorizontal: 14, color: "#0B1F3A", backgroundColor: "#fff" },
  multiline: { minHeight: 92, paddingTop: 12, textAlignVertical: "top" },
  errorInput: { borderColor: "#D92D20" },
  error: { color: "#D92D20", fontSize: 12 }
});
