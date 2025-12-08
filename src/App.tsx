import { DarkModeProvider } from "./app/context/DarkModeProvider";
import { AppProviders } from "./app/providers";
import { AppRoutes } from "./app/routes";

const App = () => {
  return (
     <DarkModeProvider>
       <AppProviders>
        <AppRoutes />
      </AppProviders>
     </DarkModeProvider>
  );
};

export default App;
