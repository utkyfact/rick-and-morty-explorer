import { configureStore } from '@reduxjs/toolkit'
import { rickAndMortyApi } from '../features/services/RickandMortyServices'

export const store = configureStore({
  reducer: {
    [rickAndMortyApi.reducerPath]:rickAndMortyApi.reducer,
  },
  middleware: (getDefaultMiddleware)=>{
    return(getDefaultMiddleware().concat(rickAndMortyApi.middleware))
  }
})
