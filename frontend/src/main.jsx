import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { Provider } from "@/components/ui/provider";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./context/userContext";
import { FilterContextProvider } from './context/filterContext.jsx';
import { ErrorContextProvider } from './context/errorContext.jsx';
import { SettingsContextProvider } from './context/settingsContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider>
      <ErrorContextProvider>
        <UserProvider>
          <FilterContextProvider>
            <SettingsContextProvider>
              <App />
            </SettingsContextProvider>
          </FilterContextProvider>
        </UserProvider>
      </ErrorContextProvider>
    </Provider>
  </StrictMode>,
)
