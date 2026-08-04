import { useContext, useState } from "react";

import { AuthContext } from "./contexts/AuthContext";
import { RoleContext } from "./contexts/RoleContext";

import ProductionProvider from "./contexts/ProductionContext";

import MainLayout from "./layouts/MainLayout";

import Navigation from "./components/Navigation";
import LogoutButton from "./components/LogoutButton";

import Login from "./pages/Login";
import ManagerDashboard from "./pages/ManagerDashboard";
import SupervisorScreen from "./pages/SupervisorScreen";
import Reports from "./pages/Reports";

function ManagerApp() {
  const [screen, setScreen] = useState("manager");

  return (
    <ProductionProvider>
      <MainLayout>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "25px",
          }}
        >
          <Navigation
            screen={screen}
            setScreen={setScreen}
          />

          <LogoutButton />
        </div>

        {screen === "manager" && (
          <ManagerDashboard />
        )}

        {screen === "supervisor" && (
          <SupervisorScreen />
        )}

        {screen === "reports" && (
          <Reports />
        )}
      </MainLayout>
    </ProductionProvider>
  );
}

function SupervisorApp() {
  return (
    <ProductionProvider>
      <MainLayout>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "25px",
          }}
        >
          <LogoutButton />
        </div>

        <SupervisorScreen />
      </MainLayout>
    </ProductionProvider>
  );
}

function App() {
  const { user } = useContext(AuthContext);
  const { role } = useContext(RoleContext);

  if (!user) {
    return <Login />;
  }

  if (role === "manager") {
    return <ManagerApp />;
  }

  if (role === "supervisor") {
    return <SupervisorApp />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "20px",
        fontWeight: "600",
      }}
    >
      Loading Role...
    </div>
  );
}

export default App;
