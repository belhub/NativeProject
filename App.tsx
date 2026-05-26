import { StatusBar } from "expo-status-bar";
import { AppStateProvider } from "./common";
import { AppNavigator } from "./navigation";

function App() {
  return (
    <AppStateProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </AppStateProvider>
  );
}

export default App;
