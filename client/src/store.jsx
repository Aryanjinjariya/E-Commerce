import { configureStore } from '@reduxjs/toolkit'
import rootReducer from './reducers'

const initialState = {}

const store = configureStore({
	preloadedState: initialState,
	reducer: rootReducer,
	middleware: getDefaultMiddleware => getDefaultMiddleware() // thunk already included
})

export default store
