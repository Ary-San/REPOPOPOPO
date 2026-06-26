import React, { useState } from "react";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { FlatList } from "react-native";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingState } from "../components/LoadingState";
import { RequestCard } from "../components/RequestCard";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../hooks/useAuth";
import { useRequests } from "../hooks/useRequests";
import { MainTabParamList } from "../navigation/AppNavigator";
import { requestPublicationService } from "../services/requestPublicationService";

type Props = BottomTabScreenProps<MainTabParamList, "MyRequests">;

export const MyRequestsScreen = ({ navigation }: Props) => {
  const { user } = useAuth();
  const { requests, setRequests, loading, error, refetch } = useRequests();
  const [busyId, setBusyId] = useState<number | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const mine = requests.filter((request) => request.requesterId === user?.id);

  const cancel = async (id: number) => {
    setBusyId(id);
    setLocalError(null);
    try {
      const updated = await requestPublicationService.cancel(id);
      setRequests((current) => current.map((item) => (item.id === id ? updated : item)));
    } catch (caught) {
      setLocalError(caught instanceof Error ? caught.message : "No se pudo cancelar la solicitud.");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <LoadingState message="Cargando tus solicitudes..." />;

  return (
    <ScreenContainer>
      <SectionHeader title="Mis solicitudes" subtitle="Revisa solicitudes pendientes, aceptadas, rechazadas o canceladas." />
      {error ? <ErrorMessage message={error} onRetry={refetch} /> : null}
      {localError ? <ErrorMessage message={localError} /> : null}
      <FlatList
        data={mine}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        ListEmptyComponent={<EmptyState title="Aun no solicitaste asientos" message="Busca rutas saliendo de UTEC o hacia campus y envia una solicitud con punto seguro." cta="Buscar viaje" onPress={() => navigation.navigate("SearchTrips")} />}
        renderItem={({ item }) => <RequestCard request={item} onCancel={() => cancel(item.id)} loading={busyId === item.id} />}
      />
    </ScreenContainer>
  );
};
