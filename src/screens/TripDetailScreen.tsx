import React, { useEffect, useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { AppInput } from "../components/AppInput";
import { ErrorMessage } from "../components/ErrorMessage";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { SAFE_PICKUP_POINTS } from "../data/limaPlaces";
import { RootStackParamList } from "../navigation/AppNavigator";
import { publicationService } from "../services/publicationService";
import { weatherService, WeatherSummary } from "../services/weatherService";
import { formatDateTime, formatKm, studentLabel } from "../utils/formatters";
import { requestCurrentCoordinates } from "../utils/locationHelpers";

type Props = NativeStackScreenProps<RootStackParamList, "TripDetail">;

export const TripDetailScreen = ({ route, navigation }: Props) => {
  const { publication } = route.params;
  const [seats, setSeats] = useState("1");
  const [pickup, setPickup] = useState(SAFE_PICKUP_POINTS[0]);
  const [message, setMessage] = useState("");
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [weather, setWeather] = useState<WeatherSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void weatherService.getUtecWeather().then(setWeather);
  }, []);

  const useGps = async () => {
    const current = await requestCurrentCoordinates();
    if (current) setCoords(current);
    else setError("Permiso de ubicacion denegado. Puedes escribir el punto seguro manualmente.");
  };

  const submit = async () => {
    if (!pickup.trim()) return setError("Indica un punto seguro de recojo.");
    if (Number(seats) < 1) return setError("Solicita al menos un asiento.");
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await publicationService.createRequest(publication.id, {
        requesterIsDriver: !publication.driverToPassenger,
        seats: Number(seats),
        pickupPointOrDestine: pickup.trim(),
        message: message.trim(),
        externalLatitude: coords?.latitude ?? null,
        externalLongitude: coords?.longitude ?? null
      });
      setSuccess("Solicitud enviada. El conductor por confirmar vera tu punto seguro.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo enviar la solicitud.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scroll>
      <SectionHeader title={publication.titulo} subtitle={`${publication.fromUTEC ? "Saliendo de UTEC" : "Hacia campus"} - ${publication.destinationOrOrigin}`} />
      <View style={styles.card}>
        <Text style={styles.label}>{publication.driverToPassenger ? "Conductor ofrece asientos" : "Pasajero busca conductor"}</Text>
        <Text style={styles.text}>{publication.descripcion || "Sin descripcion adicional."}</Text>
        <Text style={styles.text}>Autor: {studentLabel(publication.authorId)}</Text>
        <Text style={styles.text}>Salida: {formatDateTime(publication.departureTime)}</Text>
        <Text style={styles.text}>Asientos: {publication.seats}</Text>
        <Text style={styles.text}>Distancia a UTEC: {formatKm(publication.distanceToUtecKm)}</Text>
        <Text style={styles.text}>Ubicacion: {publication.destinationOrOrigin}</Text>
        {weather ? <Text style={styles.weather}>{weather.label}: {weather.temperature} C, viento {weather.windSpeed} km/h</Text> : null}
      </View>
      {error ? <ErrorMessage message={error} /> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <SectionHeader title="Solicitar" subtitle="El rol se calcula automaticamente como lo opuesto a la publicacion." />
      <AppInput label="Asientos" value={seats} onChangeText={setSeats} keyboardType="number-pad" />
      <AppInput label="Punto seguro de recojo" value={pickup} onChangeText={setPickup} />
      <AppInput label="Mensaje" value={message} onChangeText={setMessage} multiline placeholder="Estoy saliendo de clase a las 6:00 p.m." />
      <AppButton title="Usar mi ubicacion actual" variant="secondary" onPress={useGps} />
      <AppButton title="Enviar solicitud" onPress={submit} loading={loading} />
      <AppButton title="Volver" variant="ghost" onPress={() => navigation.goBack()} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 8, padding: 16, gap: 8, borderWidth: 1, borderColor: "#E4E7EC" },
  label: { color: "#18A8E0", fontWeight: "900" },
  text: { color: "#344054", lineHeight: 20 },
  weather: { color: "#0B1F3A", fontWeight: "800", backgroundColor: "#FFF4CC", padding: 10, borderRadius: 8 },
  success: { color: "#137A3A", backgroundColor: "#DDF8E8", padding: 12, borderRadius: 8, fontWeight: "800" }
});
