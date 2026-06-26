import React, { useState } from "react";
import { Image, StyleSheet, Text } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingState } from "../components/LoadingState";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { VehicleCard } from "../components/VehicleCard";
import { useAuth } from "../hooks/useAuth";
import { useVehicles } from "../hooks/useVehicles";
import { vehicleService } from "../services/vehicleService";
import { Vehicle } from "../types/vehicle";

export const VehicleScreen = () => {
  const { user } = useAuth();
  const { vehicles, setVehicles, loading, error, refetch } = useVehicles();
  const ownVehicles = vehicles.filter((vehicle) => vehicle.ownerId === user?.id);
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [form, setForm] = useState({ plate: "", brand: "", model: "", color: "", seats: "4" });
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const update = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }));
  const edit = (vehicle: Vehicle) => {
    setEditing(vehicle);
    setForm({ plate: vehicle.plate, brand: vehicle.brand, model: vehicle.model, color: vehicle.color, seats: String(vehicle.seats) });
  };
  const reset = () => {
    setEditing(null);
    setForm({ plate: "", brand: "", model: "", color: "", seats: "4" });
  };

  const pickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return setLocalError("Permiso de galeria denegado. La foto es local y opcional.");
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const submit = async () => {
    if (!form.plate.trim()) return setLocalError("La placa es obligatoria.");
    if (Number(form.seats) <= 0) return setLocalError("Los asientos deben ser mayores a 0.");
    setBusy(true);
    setLocalError(null);
    try {
      const payload = { plate: form.plate.trim().toUpperCase(), brand: form.brand.trim(), model: form.model.trim(), color: form.color.trim(), seats: Number(form.seats) };
      const saved = editing ? await vehicleService.update(editing.id, payload) : await vehicleService.create(payload);
      setVehicles((current) => editing ? current.map((item) => (item.id === saved.id ? saved : item)) : [saved, ...current]);
      reset();
    } catch (caught) {
      setLocalError(caught instanceof Error ? caught.message : "No se pudo guardar el vehiculo.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (vehicle: Vehicle) => {
    setBusy(true);
    try {
      await vehicleService.remove(vehicle.id);
      setVehicles((current) => current.filter((item) => item.id !== vehicle.id));
    } catch (caught) {
      setLocalError(caught instanceof Error ? caught.message : "No se pudo eliminar el vehiculo.");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <LoadingState message="Cargando vehiculos registrados..." />;

  return (
    <ScreenContainer scroll>
      <SectionHeader title="Vehiculo" subtitle="Registra el auto que usaras para aceptar solicitudes o publicar asientos." />
      {error ? <ErrorMessage message={error} onRetry={refetch} /> : null}
      {localError ? <ErrorMessage message={localError} /> : null}
      <AppInput label="Placa" value={form.plate} onChangeText={update("plate")} />
      <AppInput label="Marca" value={form.brand} onChangeText={update("brand")} />
      <AppInput label="Modelo" value={form.model} onChangeText={update("model")} />
      <AppInput label="Color" value={form.color} onChangeText={update("color")} />
      <AppInput label="Asientos" value={form.seats} onChangeText={update("seats")} keyboardType="number-pad" />
      {photoUri ? <Image source={{ uri: photoUri }} style={styles.preview} /> : <Text style={styles.note}>Foto opcional local: el backend actual no expone upload.</Text>}
      <AppButton title="Elegir foto local" variant="secondary" onPress={pickPhoto} />
      <AppButton title={editing ? "Actualizar vehiculo" : "Registrar vehiculo"} onPress={submit} loading={busy} />
      {editing ? <AppButton title="Cancelar edicion" variant="ghost" onPress={reset} /> : null}
      {ownVehicles.length ? ownVehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} photoUri={photoUri} onEdit={() => edit(vehicle)} onDelete={() => remove(vehicle)} />) : <EmptyState title="Sin vehiculos propios" message="Registra uno para publicar como conductor o aceptar solicitudes de pasajeros." />}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  preview: { width: "100%", height: 180, borderRadius: 8 },
  note: { color: "#667085", backgroundColor: "#fff", padding: 12, borderRadius: 8 }
});
