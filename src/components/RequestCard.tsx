import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RequestPublication } from "../types/requestPublication";
import { formatDateTime, formatKm } from "../utils/formatters";
import { AppButton } from "./AppButton";
import { StatusBadge } from "./StatusBadge";

export const RequestCard = ({ request, onCancel, loading }: { request: RequestPublication; onCancel?: () => void; loading?: boolean }) => (
  <View style={styles.card}>
    <View style={styles.row}>
      <Text style={styles.title}>Asiento solicitado</Text>
      <StatusBadge status={request.status} />
    </View>
    <Text style={styles.text}>{request.requesterIsDriver ? "Te ofreciste como conductor" : "Solicitaste ir como pasajero"}</Text>
    <Text style={styles.text}>Punto seguro de recojo: {request.pickupPointOrDestine}</Text>
    <Text style={styles.text}>Asientos: {request.seats}</Text>
    <Text style={styles.text}>Distancia a UTEC: {formatKm(request.distanceToUtecKm)}</Text>
    <Text style={styles.meta}>{formatDateTime(request.createdAt)}</Text>
    {request.status === "PENDING" && onCancel ? <AppButton title="Cancelar solicitud" variant="danger" onPress={onCancel} loading={loading} /> : null}
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 8, padding: 16, gap: 8, borderWidth: 1, borderColor: "#E4E7EC" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  title: { color: "#0B1F3A", fontWeight: "900", fontSize: 17 },
  text: { color: "#344054" },
  meta: { color: "#667085", fontSize: 12 }
});
