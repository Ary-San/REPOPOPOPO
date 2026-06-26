import React, { useEffect, useState } from "react";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { DriverRequestCard } from "../components/DriverRequestCard";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingState } from "../components/LoadingState";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../hooks/useAuth";
import { usePublications } from "../hooks/usePublications";
import { useVehicles } from "../hooks/useVehicles";
import { MainTabParamList } from "../navigation/AppNavigator";
import { publicationService } from "../services/publicationService";
import { requestPublicationService } from "../services/requestPublicationService";
import { Publication } from "../types/publication";
import { RequestPublication } from "../types/requestPublication";

type Props = BottomTabScreenProps<MainTabParamList, "DriverPanel">;
type Group = { publication: Publication; requests: RequestPublication[] };

export const DriverPanelScreen = ({ navigation }: Props) => {
  const { user } = useAuth();
  const { publications, loading, error, refetch } = usePublications();
  const { vehicles } = useVehicles();
  const [groups, setGroups] = useState<Group[]>([]);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    const loadRequests = async () => {
      const mine = publications.filter((publication) => publication.authorId === user?.id);
      const loaded: Group[] = [];
      for (const publication of mine) {
        try {
          loaded.push({ publication, requests: await publicationService.listRequests(publication.id) });
        } catch {
          loaded.push({ publication, requests: [] });
        }
      }
      setGroups(loaded);
    };
    if (!loading) void loadRequests();
  }, [publications, user?.id, loading]);

  const updateRequest = (updated: RequestPublication) => {
    setGroups((current) => current.map((group) => ({ ...group, requests: group.requests.map((item) => (item.id === updated.id ? updated : item)) })));
  };

  const accept = async (request: RequestPublication, publication: Publication) => {
    const fallbackVehicleId = vehicles.find((vehicle) => vehicle.ownerId === user?.id)?.id;
    const vehicleId = publication.vehicleId ?? fallbackVehicleId;
    if (!vehicleId) return setLocalError("Selecciona o registra un vehiculo propio para aceptar esta solicitud.");
    setBusyId(request.id);
    setLocalError(null);
    try {
      updateRequest(await requestPublicationService.accept(request.id, vehicleId));
    } catch (caught) {
      setLocalError(caught instanceof Error ? caught.message : "No se pudo aceptar la solicitud.");
    } finally {
      setBusyId(null);
    }
  };

  const reject = async (request: RequestPublication) => {
    setBusyId(request.id);
    setLocalError(null);
    try {
      updateRequest(await requestPublicationService.reject(request.id));
    } catch (caught) {
      setLocalError(caught instanceof Error ? caught.message : "No se pudo rechazar la solicitud.");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <LoadingState message="Cargando panel conductor..." />;

  return (
    <ScreenContainer>
      <SectionHeader title="Panel conductor" subtitle="Gestiona solicitudes recibidas por tus publicaciones." />
      {error ? <ErrorMessage message={error} onRetry={refetch} /> : null}
      {localError ? <ErrorMessage message={localError} onRetry={() => navigation.navigate("Vehicle")} /> : null}
      <FlatList
        data={groups}
        keyExtractor={(item) => String(item.publication.id)}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        ListEmptyComponent={<EmptyState title="Sin publicaciones propias" message="Publica una ruta desde UTEC o hacia campus para recibir solicitudes." cta="Publicar viaje" onPress={() => navigation.navigate("PublishTrip")} />}
        renderItem={({ item }) => (
          <View style={styles.group}>
            <Text style={styles.title}>{item.publication.titulo}</Text>
            {item.requests.length ? item.requests.map((request) => (
              <DriverRequestCard key={request.id} request={request} onAccept={() => accept(request, item.publication)} onReject={() => reject(request)} loading={busyId === request.id} />
            )) : <Text style={styles.empty}>Aun sin solicitudes para esta ruta.</Text>}
          </View>
        )}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  group: { gap: 10, backgroundColor: "#E9F7FC", padding: 12, borderRadius: 8 },
  title: { color: "#0B1F3A", fontSize: 18, fontWeight: "900" },
  empty: { color: "#475467" }
});
