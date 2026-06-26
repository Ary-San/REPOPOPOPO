import React, { useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text } from "react-native";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { ErrorMessage } from "../components/ErrorMessage";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../hooks/useAuth";
import { RootStackParamList } from "../navigation/AppNavigator";
import { isUtecEmail } from "../utils/validators";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export const LoginScreen = ({ navigation }: Props) => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!isUtecEmail(email)) return setError("Usa tu correo institucional @utec.edu.pe.");
    if (!password) return setError("Ingresa tu contrasena.");
    setLoading(true);
    setError(null);
    try {
      await login({ email: email.trim(), password });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo iniciar sesion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scroll>
      <SectionHeader title="Iniciar sesion" subtitle="Entra con tu correo UTEC para ver viajes reales y solicitudes." />
      {error ? <ErrorMessage message={error} /> : null}
      <AppInput label="Email UTEC" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="nombre@utec.edu.pe" />
      <AppInput label="Contrasena" value={password} onChangeText={setPassword} secureTextEntry placeholder="Minimo 8 caracteres" />
      <AppButton title="Entrar a Carpool UTEC" onPress={submit} loading={loading} />
      <Text style={styles.link} onPress={() => navigation.navigate("Register")}>Crear cuenta institucional</Text>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  link: { textAlign: "center", color: "#18A8E0", fontWeight: "800", marginTop: 8 }
});
