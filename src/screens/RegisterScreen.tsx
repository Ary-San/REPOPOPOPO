import React, { useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { ErrorMessage } from "../components/ErrorMessage";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../hooks/useAuth";
import { RootStackParamList } from "../navigation/AppNavigator";
import { validateRegister } from "../utils/validators";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;
type StartMode = "passenger" | "driver";

export const RegisterScreen = ({ navigation }: Props) => {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", lastName: "", email: "", password: "", confirmPassword: "", phone: "", studentCode: "", career: "Ciencia_de_la_Computacion", cycle: "1" });
  const [mode, setMode] = useState<StartMode>("passenger");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async () => {
    const cycle = Number(form.cycle);
    const validation = validateRegister({ ...form, cycle });
    if (validation) return setError(validation);
    setLoading(true);
    setError(null);
    try {
      await register({
        name: form.name.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
        studentCode: form.studentCode.trim().toUpperCase(),
        career: form.career.trim(),
        cycle
      });
      if (mode === "driver") {
        navigation.navigate("MainTabs", { screen: "Vehicle" });
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo crear tu cuenta.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scroll>
      <SectionHeader title="Crear cuenta UTEC" subtitle="Valida tus datos institucionales antes de publicar o solicitar asientos." />
      {error ? <ErrorMessage message={error} /> : null}
      <AppInput label="Nombre" value={form.name} onChangeText={update("name")} />
      <AppInput label="Apellido" value={form.lastName} onChangeText={update("lastName")} />
      <AppInput label="Email UTEC" value={form.email} onChangeText={update("email")} keyboardType="email-address" />
      <AppInput label="Contrasena" value={form.password} onChangeText={update("password")} secureTextEntry />
      <AppInput label="Confirmar contrasena" value={form.confirmPassword} onChangeText={update("confirmPassword")} secureTextEntry />
      <AppInput label="Telefono" value={form.phone} onChangeText={update("phone")} keyboardType="phone-pad" />
      <AppInput label="Codigo de estudiante" value={form.studentCode} onChangeText={update("studentCode")} placeholder="U#########" />
      <AppInput label="Carrera" value={form.career} onChangeText={update("career")} />
      <AppInput label="Ciclo" value={form.cycle} onChangeText={update("cycle")} keyboardType="number-pad" />
      <Text style={styles.label}>Como quieres empezar hoy?</Text>
      <View style={styles.segment}>
        <Pressable style={[styles.option, mode === "passenger" && styles.selected]} onPress={() => setMode("passenger")}><Text style={styles.optionText}>Buscar movilidad</Text></Pressable>
        <Pressable style={[styles.option, mode === "driver" && styles.selected]} onPress={() => setMode("driver")}><Text style={styles.optionText}>Publicar como conductor</Text></Pressable>
      </View>
      <AppButton title="Crear cuenta" onPress={submit} loading={loading} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  label: { color: "#0B1F3A", fontWeight: "800" },
  segment: { flexDirection: "row", gap: 10 },
  option: { flex: 1, minHeight: 52, borderRadius: 8, backgroundColor: "#fff", borderWidth: 1, borderColor: "#D0D5DD", justifyContent: "center", alignItems: "center", padding: 8 },
  selected: { borderColor: "#18A8E0", backgroundColor: "#E9F7FC" },
  optionText: { color: "#0B1F3A", fontWeight: "800", textAlign: "center" }
});
