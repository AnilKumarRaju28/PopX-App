import { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import LoginScreen from "./components/LoginScreen";
import RegisterScreen from "./components/RegisterScreen";
import AccountScreen from "./components/AccountScreen";

export default function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div className="phone-frame">
      {screen === "welcome" && (
        <WelcomeScreen
          onCreateAccount={() => setScreen("register")}
          onLogin={() => setScreen("login")}
        />
      )}
      {screen === "login" && (
        <LoginScreen
          onBack={() => setScreen("welcome")}
          onLogin={() => setScreen("account")}
        />
      )}
      {screen === "register" && (
        <RegisterScreen
          onBack={() => setScreen("welcome")}
          onRegister={() => setScreen("account")}
        />
      )}
      {screen === "account" && (
        <AccountScreen onLogout={() => setScreen("welcome")} />
      )}
    </div>
  );
}