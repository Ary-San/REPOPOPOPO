import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingState } from "../components/LoadingState";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { VehicleCard } from "../components/VehicleCard";
import { useAuth } from "../hooks/useAuth";
import { useVehicles } from "../hooks/useVehicles";

export const ProfileScreen = () => {
  const { user, logout } = useAuth();
  const { vehicles, loading, error, refetch } = useVehicles();
  const ownVehicles = vehicles.filter((vehicle) => vehicle.ownerId === user?.id);

  if (!user || loading) return <LoadingState message="Cargando perfil UTEC..." />;

  return (
    <ScreenContainer scroll>
      <SectionHeader title={`${user.name} ${user.lastName}`} subtitle="Modo de uso flexible: puedes ser pasajero o conductor segun el viaje." />
      {error ? <ErrorMessage message={error} onRetry={refetch} /> : null}
      <View style={styles.card}>
        <Row label="Email" value={user.email} />
        <Row label="Telefono" value={user.phone} />
        <Row label="Codigo" value={user.studentCode} />
        <Row label="Carrera" value={user.career} />
        <Row label="Ciclo" value={String(user.cycle)} />
        <Row label="Rating" value={user.rating ? user.rating.toFixed(1) : "Sin calificaciones"} />
        <Row label="Rol backend" value={user.role} />
      </View>
      <SectionHeader title="Vehiculos propios" />
      {ownVehicles.length ? ownVehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />) : <EmptyState title="Sin vehiculos" message="Puedes buscar movilidad como pasajero o registrar un vehiculo cuando quieras conducir." />}
      <AppButton title="Cerrar sesion" variant="danger" onPress={logout} />
    </ScreenContainer>
  );
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 8, borderWidth: 1, borderColor: "#EAECF0", gap: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  label: { color: "#667085", fontWeight: "700" },
  value: { color: "#0B1F3A", fontWeight: "800", flex: 1, textAlign: "right" }
});
