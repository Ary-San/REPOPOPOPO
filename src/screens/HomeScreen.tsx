import React, { useEffect, useState } from "react";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingState } from "../components/LoadingState";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../hooks/useAuth";
import { usePublications } from "../hooks/usePublications";
import { useRequests } from "../hooks/useRequests";
import { useVehicles } from "../hooks/useVehicles";
import { MainTabParamList } from "../navigation/AppNavigator";
import { rideService } from "../services/rideService";
import { Ride } from "../types/ride";

type Props = BottomTabScreenProps<MainTabParamList, "Home">;

export const HomeScreen = ({ navigation }: Props) => {
  const { user } = useAuth();
  const { publications, loading: loadingPublications, error: publicationsError, refetch } = usePublications();
  const { requests } = useRequests();
  const { vehicles } = useVehicles();
  const [rides, setRides] = useState<Ride[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        setRides(await rideService.list());
      } catch {
        setRides([]);
      }
    };
    void load();
  }, []);

  if (loadingPublications) return <LoadingState message="Cargando rutas cerca de UTEC..." />;

  const myPublications = publications.filter((item) => item.authorId === user?.id);
  const pendingRequests = requests.filter((item) => item.requesterId === user?.id && item.status === "PENDING");
  const myVehicles = vehicles.filter((vehicle) => vehicle.ownerId === user?.id);
  const myRides = rides.filter((ride) => ride.driverId === user?.id || myPublications.some((publication) => publication.id === ride.publicationId));

  return (
    <ScreenContainer scroll>
      <SectionHeader title={`Hola, ${user?.name || "UTEC"}`} subtitle="Coordina movilidad entre clases, salidas de campus y puntos seguros en Lima." />
      {publicationsError ? <ErrorMessage message={publicationsError} onRetry={refetch} /> : null}
      <View style={styles.grid}>
        <Metric label="Publicaciones disponibles" value={publications.length} />
        <Metric label="Solicitudes pendientes" value={pendingRequests.length} />
        <Metric label="Mis publicaciones" value={myPublications.length} />
        <Metric label="Viajes confirmados" value={myRides.length} />
      </View>
      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Modo de uso flexible</Text>
        <Text style={styles.noticeText}>Puedes ser pasajero o conductor segun el viaje. Vehiculos propios registrados: {myVehicles.length}</Text>
      </View>
      <View style={styles.actions}>
        <AppButton title="Buscar viaje" onPress={() => navigation.navigate("SearchTrips")} />
        <AppButton title="Publicar viaje" onPress={() => navigation.navigate("PublishTrip")} variant="secondary" />
        <AppButton title="Mis solicitudes" onPress={() => navigation.navigate("MyRequests")} variant="secondary" />
        <AppButton title="Panel conductor" onPress={() => navigation.navigate("DriverPanel")} variant="secondary" />
        <AppButton title="Vehiculo" onPress={() => navigation.navigate("Vehicle")} variant="secondary" />
        <AppButton title="Perfil" onPress={() => navigation.navigate("Profile")} variant="secondary" />
      </View>
    </ScreenContainer>
  );
};

const Metric = ({ label, value }: { label: string; value: number }) => (
  <View style={styles.metric}>
    <Text style={styles.metricValue}>{value}</Text>
    <Text style={styles.metricLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  metric: { width: "48%", backgroundColor: "#fff", borderRadius: 8, padding: 14, borderWidth: 1, borderColor: "#EAECF0" },
  metricValue: { color: "#18A8E0", fontSize: 30, fontWeight: "900" },
  metricLabel: { color: "#0B1F3A", fontWeight: "800" },
  notice: { backgroundColor: "#0B1F3A", padding: 16, borderRadius: 8, gap: 5 },
  noticeTitle: { color: "#fff", fontWeight: "900", fontSize: 16 },
  noticeText: { color: "#D0D5DD", lineHeight: 20 },
  actions: { gap: 10 }
});
