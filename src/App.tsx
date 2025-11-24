import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { HomeScreen } from "./components/HomeScreen";
import { RouteDetailScreen } from "./components/RouteDetailScreen";
import { MapScreen } from "./components/MapScreen";
import { BusInfoScreen } from "./components/BusInfoScreen";
import { AdminDashboard } from "./components/AdminDashboard";
import { ProfileScreen } from "./components/ProfileScreen";
import { BottomNav } from "./components/BottomNav";

type Screen =
  | "login"
  | "register"
  | "home"
  | "map"
  | "routes"
  | "profile"
  | "route-detail"
  | "bus-info"
  | "admin";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(true); // Set to true for demo purposes
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleRegister = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setCurrentScreen("login");
  };

  const handleNavigate = (screen: string) => {
    if (screen === "routes") {
      setCurrentScreen("home");
    } else {
      setCurrentScreen(screen as Screen);
    }
  };

  const handleNavigateToRoute = (routeId: string) => {
    setSelectedRouteId(routeId);
    setCurrentScreen("route-detail");
  };

  const handleNavigateToBus = (busId: string) => {
    setSelectedBusId(busId);
    setCurrentScreen("bus-info");
  };

  const renderScreen = () => {
    if (!isLoggedIn) {
      if (currentScreen === "register") {
        return (
          <RegisterScreen
            onRegister={handleRegister}
            onNavigateToLogin={() => setCurrentScreen("login")}
          />
        );
      }
      return (
        <LoginScreen
          onLogin={handleLogin}
          onNavigateToRegister={() => setCurrentScreen("register")}
        />
      );
    }

    switch (currentScreen) {
      case "home":
        return (
          <HomeScreen
            onNavigateToRoute={handleNavigateToRoute}
            onNavigateToMap={() => setCurrentScreen("map")}
            isAdmin={isAdmin}
            onNavigateToAdmin={() => setCurrentScreen("admin")}
          />
        );
      case "map":
        return (
          <MapScreen
            onBack={() => setCurrentScreen("home")}
            onSelectBus={handleNavigateToBus}
          />
        );
      case "route-detail":
        return (
          <RouteDetailScreen
            routeId={selectedRouteId || "1"}
            onBack={() => setCurrentScreen("home")}
            onNavigateToMap={() => setCurrentScreen("map")}
          />
        );
      case "bus-info":
        return (
          <BusInfoScreen
            busId={selectedBusId || "1"}
            onBack={() => setCurrentScreen("map")}
          />
        );
      case "admin":
        return <AdminDashboard onBack={() => setCurrentScreen("home")} />;
      case "profile":
        return <ProfileScreen isAdmin={isAdmin} onLogout={handleLogout} />;
      default:
        return (
          <HomeScreen
            onNavigateToRoute={handleNavigateToRoute}
            onNavigateToMap={() => setCurrentScreen("map")}
            isAdmin={isAdmin}
            onNavigateToAdmin={() => setCurrentScreen("admin")}
          />
        );
    }
  };

  return (
    <div className="size-full flex items-center justify-center bg-background">
      {/* Mobile Container */}
      <div className="w-full max-w-md h-[844px] bg-background relative overflow-hidden rounded-3xl shadow-2xl">
        {renderScreen()}
        {isLoggedIn &&
          currentScreen !== "admin" &&
          currentScreen !== "route-detail" &&
          currentScreen !== "bus-info" && (
            <BottomNav active={currentScreen} onNavigate={handleNavigate} />
          )}
      </div>
    </div>
  );
}
