import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Publication } from "../types/publication";
import { formatDateTime, formatKm, studentLabel } from "../utils/formatters";
import { AppButton } from "./AppButton";

export const TripCard = ({ publication, onPress }: { publication: Publication; onPress: () => void }) => (
  <Pressable style={styles.card} onPress={onPress}>
    <View style={styles.row}>
      <Text style={styles.tag}>{publication.driverToPassenger ? "Ofrece asiento" : "Busca conductor"}</Text>
      <Text style={styles.seats}>{publication.seats} asiento(s)</Text>
    </View>
    <Text style={styles.title}>{publication.titulo}</Text>
    <Text style={styles.route}>{publication.fromUTEC ? "Saliendo de UTEC" : "Hacia campus"} - {publication.destinationOrOrigin}</Text>
    <Text style={styles.meta}>{formatDateTime(publication.departureTime)}</Text>
    <Text style={styles.meta}>Distancia a UTEC: {formatKm(publication.distanceToUtecKm)}</Text>
    <Text style={styles.author}>{studentLabel(publication.authorId)}</Text>
    <AppButton title="Ver detalle" onPress={onPress} variant="secondary" />
  </Pressable>
);

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 8, padding: 16, gap: 9, borderWidth: 1, borderColor: "#E4E7EC" },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  tag: { color: "#0B1F3A", fontWeight: "900", backgroundColor: "#E9F7FC", paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8, overflow: "hidden" },
  seats: { color: "#475467", fontWeight: "700" },
  title: { color: "#0B1F3A", fontSize: 18, fontWeight: "900" },
  route: { color: "#101828", lineHeight: 20 },
  meta: { color: "#475467" },
  author: { color: "#18A8E0", fontWeight: "700" }
});
