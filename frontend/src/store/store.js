import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web

import filterReducer from '../features/filter/filterSlice'
import userReducer from '../features/user/userSlice'

// Combine reducers (in case you have more in the future)
const rootReducer = combineReducers({
  filter: filterReducer,
  user: userReducer,
})

// Configure persistence
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['filter', 'user'], // only persist these slices
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // needed for redux-persist
    }),
})

export const persistor = persistStore(store)