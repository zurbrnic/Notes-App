import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { Provider } from "@/components/ui/provider";
import { Provider as ReduxProvider } from 'react-redux'
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./context/userContext";
import { FilterContextProvider } from './context/filterContext.jsx';
import { ErrorContextProvider } from './context/errorContext.jsx';
import { SettingsContextProvider } from './context/settingsContext.jsx';
import { PersistGate } from 'redux-persist/integration/react'
import { persistor, store } from './store/store'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Provider >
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
      </PersistGate>
    </ReduxProvider>
  </StrictMode>,
)
