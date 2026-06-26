import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RequestStatus } from "../types/requestPublication";

const COLORS: Record<RequestStatus, { bg: string; text: string; label: string }> = {
  PENDING: { bg: "#FFF4CC", text: "#7A5A00", label: "Pendiente" },
  ACCEPTED: { bg: "#DDF8E8", text: "#137A3A", label: "Aceptada" },
  REJECTED: { bg: "#FDECEC", text: "#B42318", label: "Rechazada" },
  CANCELLED: { bg: "#EAECF0", text: "#475467", label: "Cancelada" }
};

export const StatusBadge = ({ status }: { status: RequestStatus }) => {
  const colors = COLORS[status];
  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{colors.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: { alignSelf: "flex-start", paddingVertical: 5, paddingHorizontal: 10, borderRadius: 8 },
  text: { fontWeight: "800", fontSize: 12 }
});
