import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import { ColorModeProvider } from "@/components/ui/color-mode"
import { Provider as ReduxProvider } from 'react-redux'
import { BrowserRouter } from "react-router-dom";
import { ErrorContextProvider } from './context/errorContext.jsx';
import { PersistGate } from 'redux-persist/integration/react'
import { persistor, store } from './store/store'
import theme from './theme/theme.js';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ChakraProvider value={defaultSystem} >
          <ColorModeProvider forcedTheme="light">
            <ErrorContextProvider>
              <App />
            </ErrorContextProvider>
          </ColorModeProvider>
        </ChakraProvider>
      </PersistGate>
    </ReduxProvider>
  </StrictMode>,
)
