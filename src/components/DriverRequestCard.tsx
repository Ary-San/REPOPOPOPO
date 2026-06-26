import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RequestPublication } from "../types/requestPublication";
import { studentLabel } from "../utils/formatters";
import { AppButton } from "./AppButton";
import { StatusBadge } from "./StatusBadge";

export const DriverRequestCard = ({
  request,
  onAccept,
  onReject,
  loading
}: {
  request: RequestPublication;
  onAccept: () => void;
  onReject: () => void;
  loading?: boolean;
}) => (
  <View style={styles.card}>
    <View style={styles.row}>
      <Text style={styles.title}>{studentLabel(request.requesterId)}</Text>
      <StatusBadge status={request.status} />
    </View>
    <Text style={styles.text}>Asientos: {request.seats}</Text>
    <Text style={styles.text}>Punto seguro de recojo: {request.pickupPointOrDestine}</Text>
    <Text style={styles.text}>{request.message || "Sin mensaje adicional."}</Text>
    {request.status === "PENDING" ? (
      <View style={styles.actions}>
        <AppButton title="Aceptar" onPress={onAccept} loading={loading} style={styles.action} />
        <AppButton title="Rechazar" onPress={onReject} loading={loading} variant="danger" style={styles.action} />
      </View>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 8, padding: 14, gap: 8, borderWidth: 1, borderColor: "#E4E7EC" },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  title: { color: "#0B1F3A", fontWeight: "900" },
  text: { color: "#344054" },
  actions: { flexDirection: "row", gap: 10 },
  action: { flex: 1 }
});
