import React, { useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { ErrorMessage } from "../components/ErrorMessage";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { RootStackParamList } from "../navigation/AppNavigator";
import { reviewService } from "../services/reviewService";

type Props = NativeStackScreenProps<RootStackParamList, "Review">;

export const ReviewScreen = ({ route, navigation }: Props) => {
  const [rideId, setRideId] = useState(route.params?.rideId ? String(route.params.rideId) : "");
  const [reviewedId, setReviewedId] = useState(route.params?.reviewedId ? String(route.params.reviewedId) : "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const submit = async () => {
    if (!Number(rideId) || !Number(reviewedId)) return setError("Necesitas rideId y reviewedId de un viaje confirmado.");
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await reviewService.create({ rideId: Number(rideId), reviewedId: Number(reviewedId), rating, comment: comment.trim() });
      setSuccess("Calificacion enviada.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo enviar la calificacion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scroll>
      <SectionHeader title="Calificar viaje" subtitle="Disponible despues de un viaje confirmado con rideId." />
      {error ? <ErrorMessage message={error} /> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <AppInput label="Ride ID" value={rideId} onChangeText={setRideId} keyboardType="number-pad" />
      <AppInput label="Reviewed ID" value={reviewedId} onChangeText={setReviewedId} keyboardType="number-pad" />
      <View style={styles.stars}>{[1, 2, 3, 4, 5].map((value) => <Pressable key={value} onPress={() => setRating(value)} style={[styles.star, rating >= value && styles.active]}><Text style={styles.starText}>{value}</Text></Pressable>)}</View>
      <AppInput label="Comentario" value={comment} onChangeText={setComment} multiline />
      <AppButton title="Enviar calificacion" onPress={submit} loading={loading} />
      <AppButton title="Volver" variant="ghost" onPress={() => navigation.goBack()} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  stars: { flexDirection: "row", gap: 8 },
  star: { width: 44, height: 44, borderRadius: 8, borderWidth: 1, borderColor: "#D0D5DD", backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  active: { backgroundColor: "#FFF4CC", borderColor: "#E9B800" },
  starText: { color: "#0B1F3A", fontWeight: "900" },
  success: { color: "#137A3A", backgroundColor: "#DDF8E8", padding: 12, borderRadius: 8, fontWeight: "800" }
});
