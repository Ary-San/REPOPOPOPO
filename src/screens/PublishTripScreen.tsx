import React, { useState } from "react";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../hooks/useAuth";
import { useVehicles } from "../hooks/useVehicles";
import { MainTabParamList } from "../navigation/AppNavigator";
import { publicationService } from "../services/publicationService";
import { toLocalDateTimeIso } from "../utils/formatters";
import { requestCurrentCoordinates } from "../utils/locationHelpers";

type Props = BottomTabScreenProps<MainTabParamList, "PublishTrip">;

export const PublishTripScreen = ({ navigation }: Props) => {
  const { user } = useAuth();
  const { vehicles } = useVehicles();
  const ownVehicles = vehicles.filter((vehicle) => vehicle.ownerId === user?.id);
  const [driverMode, setDriverMode] = useState(true);
  const [fromUTEC, setFromUTEC] = useState(true);
  const [vehicleId, setVehicleId] = useState<number | null>(ownVehicles[0]?.id ?? null);
  const [form, setForm] = useState({ titulo: "", descripcion: "", destinationOrOrigin: "Barranco", departureTime: "", seats: "1" });
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const update = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async () => {
    if (!form.titulo.trim()) return setError("Agrega un titulo concreto para la ruta.");
    if (!form.destinationOrOrigin.trim()) return setError("Indica distrito o punto externo.");
    if (Number(form.seats) < 1) return setError("Publica al menos un asiento.");
    if (driverMode && !vehicleId) return setError("Para ofrecer asientos debes seleccionar un vehiculo registrado.");
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await publicationService.create({
        fromUTEC,
        driverToPassenger: driverMode,
        seats: Number(form.seats),
        titulo: form.titulo.trim(),
        descripcion: form.descripcion.trim(),
        destinationOrOrigin: form.destinationOrOrigin.trim(),
        externalLatitude: coords?.latitude ?? null,
        externalLongitude: coords?.longitude ?? null,
        departureTime: toLocalDateTimeIso(form.departureTime),
        vehicleId: driverMode ? vehicleId : null
      });
      setSuccess("Publicacion creada. Ya aparece para estudiantes UTEC.");
      setForm({ titulo: "", descripcion: "", destinationOrOrigin: "Barranco", departureTime: "", seats: "1" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo publicar el viaje.");
    } finally {
      setLoading(false);
    }
  };

  const gps = async () => {
    const current = await requestCurrentCoordinates();
    if (current) setCoords(current);
    else setError("Permiso de ubicacion denegado. La publicacion puede enviarse sin coordenadas.");
  };

  return (
    <ScreenContainer scroll>
      <SectionHeader title="Publicar viaje" subtitle="Crea una ruta real entre campus, distritos de Lima y horarios de clase." />
      {error ? <ErrorMessage message={error} /> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <View style={styles.segment}>
        <Segment label="Tengo auto y ofrezco asientos" active={driverMode} onPress={() => setDriverMode(true)} />
        <Segment label="Busco conductor" active={!driverMode} onPress={() => setDriverMode(false)} />
      </View>
      <View style={styles.segment}>
        <Segment label="Saliendo de UTEC" active={fromUTEC} onPress={() => setFromUTEC(true)} />
        <Segment label="Hacia campus" active={!fromUTEC} onPress={() => setFromUTEC(false)} />
      </View>
      <AppInput label="Titulo" value={form.titulo} onChangeText={update("titulo")} placeholder="UTEC a Miraflores despues de Calculo" />
      <AppInput label="Descripcion" value={form.descripcion} onChangeText={update("descripcion")} multiline />
      <AppInput label="Distrito o punto externo" value={form.destinationOrOrigin} onChangeText={update("destinationOrOrigin")} />
      <AppInput label="Fecha y hora ISO" value={form.departureTime} onChangeText={update("departureTime")} placeholder="2026-06-26T18:30:00" />
      <AppInput label="Asientos" value={form.seats} onChangeText={update("seats")} keyboardType="number-pad" />
      {driverMode ? (
        ownVehicles.length ? (
          <View style={styles.vehicleList}>
            {ownVehicles.map((vehicle) => <Segment key={vehicle.id} label={`${vehicle.plate} - ${vehicle.brand}`} active={vehicleId === vehicle.id} onPress={() => setVehicleId(vehicle.id)} />)}
          </View>
        ) : (
          <EmptyState title="Registra tu vehiculo" message="Para ofrecer asientos, el backend exige vehicleId." cta="Ir a Vehiculo" onPress={() => navigation.navigate("Vehicle")} />
        )
      ) : null}
      <AppButton title="Usar GPS para coordenadas externas" variant="secondary" onPress={gps} />
      <AppButton title="Publicar" onPress={submit} loading={loading} disabled={driverMode && ownVehicles.length === 0} />
    </ScreenContainer>
  );
};

const Segment = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
  <Pressable style={[styles.option, active && styles.active]} onPress={onPress}><Text style={[styles.optionText, active && styles.activeText]}>{label}</Text></Pressable>
);

const styles = StyleSheet.create({
  segment: { flexDirection: "row", gap: 10 },
  option: { flex: 1, minHeight: 50, borderRadius: 8, borderWidth: 1, borderColor: "#D0D5DD", backgroundColor: "#fff", justifyContent: "center", padding: 10 },
  active: { backgroundColor: "#0B1F3A", borderColor: "#0B1F3A" },
  optionText: { color: "#0B1F3A", fontWeight: "800", textAlign: "center" },
  activeText: { color: "#fff" },
  vehicleList: { gap: 8 },
  success: { color: "#137A3A", backgroundColor: "#DDF8E8", padding: 12, borderRadius: 8, fontWeight: "800" }
});
