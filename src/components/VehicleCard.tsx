import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Vehicle } from "../types/vehicle";
import { AppButton } from "./AppButton";

export const VehicleCard = ({ vehicle, photoUri, onEdit, onDelete }: { vehicle: Vehicle; photoUri?: string | null; onEdit?: () => void; onDelete?: () => void }) => (
  <View style={styles.card}>
    {photoUri ? <Image source={{ uri: photoUri }} style={styles.image} /> : <View style={styles.placeholder}><Text style={styles.placeholderText}>{vehicle.color}</Text></View>}
    <View style={styles.body}>
      <Text style={styles.title}>{vehicle.brand} {vehicle.model}</Text>
      <Text style={styles.text}>Placa {vehicle.plate}</Text>
      <Text style={styles.text}>{vehicle.seats} asientos registrados</Text>
      {(onEdit || onDelete) ? (
        <View style={styles.actions}>
          {onEdit ? <AppButton title="Editar" variant="secondary" onPress={onEdit} style={styles.action} /> : null}
          {onDelete ? <AppButton title="Eliminar" variant="danger" onPress={onDelete} style={styles.action} /> : null}
        </View>
      ) : null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 8, overflow: "hidden", borderWidth: 1, borderColor: "#E4E7EC" },
  image: { width: "100%", height: 150 },
  placeholder: { height: 96, backgroundColor: "#0B1F3A", alignItems: "center", justifyContent: "center" },
  placeholderText: { color: "#fff", fontWeight: "900" },
  body: { padding: 14, gap: 6 },
  title: { color: "#0B1F3A", fontSize: 18, fontWeight: "900" },
  text: { color: "#475467" },
  actions: { flexDirection: "row", gap: 10, marginTop: 8 },
  action: { flex: 1 }
});
