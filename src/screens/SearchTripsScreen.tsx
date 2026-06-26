import React, { useMemo, useState } from "react";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { AppInput } from "../components/AppInput";
import { EmptyState } from "../components/EmptyState";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingState } from "../components/LoadingState";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionHeader } from "../components/SectionHeader";
import { TripCard } from "../components/TripCard";
import { LIMA_DISTRICTS } from "../data/limaPlaces";
import { usePublications } from "../hooks/usePublications";
import { MainTabParamList } from "../navigation/AppNavigator";

type Props = BottomTabScreenProps<MainTabParamList, "SearchTrips">;
type TypeFilter = "all" | "driver" | "passenger";
type DirectionFilter = "all" | "from" | "to";

export const SearchTripsScreen = ({ navigation }: Props) => {
  const { publications, loading, error, refetch } = usePublications();
  const [type, setType] = useState<TypeFilter>("all");
  const [direction, setDirection] = useState<DirectionFilter>("all");
  const [district, setDistrict] = useState("Todos");
  const [minSeats, setMinSeats] = useState(1);
  const [dateFilter, setDateFilter] = useState("");

  const filtered = useMemo(() => publications.filter((item) => {
    if (type === "driver" && !item.driverToPassenger) return false;
    if (type === "passenger" && item.driverToPassenger) return false;
    if (direction === "from" && !item.fromUTEC) return false;
    if (direction === "to" && item.fromUTEC) return false;
    if (district !== "Todos" && !item.destinationOrOrigin.toLowerCase().includes(district.toLowerCase())) return false;
    if (dateFilter.trim() && !item.departureTime.startsWith(dateFilter.trim())) return false;
    return item.seats >= minSeats;
  }), [publications, type, direction, district, minSeats, dateFilter]);

  if (loading) return <LoadingState message="Buscando publicaciones hacia y desde campus..." />;

  return (
    <ScreenContainer>
      <SectionHeader title="Buscar viajes" subtitle="Filtra por direccion, distrito de Lima, fecha y asientos disponibles." />
      {error ? <ErrorMessage message={error} onRetry={refetch} /> : null}
      <View style={styles.filters}>
        <Filter label="Todos" active={type === "all"} onPress={() => setType("all")} />
        <Filter label="Ofrece asiento" active={type === "driver"} onPress={() => setType("driver")} />
        <Filter label="Busca conductor" active={type === "passenger"} onPress={() => setType("passenger")} />
        <Filter label="Saliendo de UTEC" active={direction === "from"} onPress={() => setDirection(direction === "from" ? "all" : "from")} />
        <Filter label="Hacia campus" active={direction === "to"} onPress={() => setDirection(direction === "to" ? "all" : "to")} />
        <Filter label={`Asientos ${minSeats}+`} active onPress={() => setMinSeats(minSeats >= 4 ? 1 : minSeats + 1)} />
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={["Todos", ...LIMA_DISTRICTS]}
        keyExtractor={(item) => item}
        style={styles.districts}
        renderItem={({ item }) => <Filter label={item} active={district === item} onPress={() => setDistrict(item)} />}
      />
      <AppInput label="Fecha" value={dateFilter} onChangeText={setDateFilter} placeholder="2026-06-26" />
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState title="Sin rutas para ese filtro" message="Prueba otro distrito o revisa publicaciones saliendo de UTEC entre cambios de clase." cta="Publicar viaje" onPress={() => navigation.navigate("PublishTrip")} />}
        renderItem={({ item }) => <TripCard publication={item} onPress={() => navigation.getParent()?.navigate("TripDetail", { publication: item })} />}
      />
    </ScreenContainer>
  );
};

const Filter = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
  <Pressable onPress={onPress} style={[styles.filter, active && styles.activeFilter]}><Text style={[styles.filterText, active && styles.activeText]}>{label}</Text></Pressable>
);

const styles = StyleSheet.create({
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  districts: { maxHeight: 46 },
  filter: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 8, backgroundColor: "#fff", borderWidth: 1, borderColor: "#D0D5DD", marginRight: 8 },
  activeFilter: { backgroundColor: "#0B1F3A", borderColor: "#0B1F3A" },
  filterText: { color: "#0B1F3A", fontWeight: "800" },
  activeText: { color: "#fff" },
  list: { gap: 12, paddingBottom: 24 }
});
