import { createContext, useReducer } from 'react'
import './App.css'
import Catalog from './components/pages/Catalog'
import Header from './components/Header'
import { initialState, reducer } from './reducer/productsReducer'
import { Outlet } from 'react-router'

export const MyContext = createContext()

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <MyContext.Provider value={{state, dispatch}}>
      <Header />
      <Outlet />
    </MyContext.Provider>
  )
}

export default App
