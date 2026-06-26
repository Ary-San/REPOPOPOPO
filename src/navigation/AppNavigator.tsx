import React from "react";
import { NavigationContainer, NavigatorScreenParams } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useAuth } from "../hooks/useAuth";
import { LoadingState } from "../components/LoadingState";
import { Publication } from "../types/publication";
import { WelcomeScreen } from "../screens/WelcomeScreen";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { SearchTripsScreen } from "../screens/SearchTripsScreen";
import { TripDetailScreen } from "../screens/TripDetailScreen";
import { PublishTripScreen } from "../screens/PublishTripScreen";
import { MyRequestsScreen } from "../screens/MyRequestsScreen";
import { DriverPanelScreen } from "../screens/DriverPanelScreen";
import { VehicleScreen } from "../screens/VehicleScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { ReviewScreen } from "../screens/ReviewScreen";

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  TripDetail: { publication: Publication };
  Review: { rideId?: number; reviewedId?: number };
};

export type MainTabParamList = {
  Home: undefined;
  SearchTrips: undefined;
  PublishTrip: undefined;
  MyRequests: undefined;
  DriverPanel: undefined;
  Vehicle: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: "#18A8E0",
      tabBarInactiveTintColor: "#667085",
      tabBarStyle: { minHeight: 62, paddingBottom: 8, paddingTop: 8 }
    }}
  >
    <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Inicio" }} />
    <Tab.Screen name="SearchTrips" component={SearchTripsScreen} options={{ title: "Buscar" }} />
    <Tab.Screen name="PublishTrip" component={PublishTripScreen} options={{ title: "Publicar" }} />
    <Tab.Screen name="MyRequests" component={MyRequestsScreen} options={{ title: "Solicitudes" }} />
    <Tab.Screen name="DriverPanel" component={DriverPanelScreen} options={{ title: "Conductor" }} />
    <Tab.Screen name="Vehicle" component={VehicleScreen} options={{ title: "Vehiculo" }} />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "Perfil" }} />
  </Tab.Navigator>
);

export const AppNavigator = () => {
  const { loading, isAuthenticated } = useAuth();
  if (loading) return <LoadingState message="Validando sesion UTEC..." />;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="TripDetail" component={TripDetailScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
